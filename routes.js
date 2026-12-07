const express = require('express');
const router = express.Router();
const crypto = require('crypto');
const db = require('./services/dbservice.js');
const event = require('./models/event.js');

router.use(express.urlencoded({
    extended: true
}));

db.connect()
    .then(function (response) {
        console.log(response);
    })
    .catch(function (error) {
        console.log(error.message);
    });

router.post('/api/events', authenticationCheck);
router.put('/api/events/:id', authenticationCheck);
router.put('/api/events/*event', authenticationCheck);
router.delete('/api/events/*event', authenticationCheck);
router.get('/api/organizer/logout', authenticationCheck);
router.post('/api/addAct', authenticationCheck);


///////////////////////////////////////////////////////////////////////////////////
//1.Record Creation
router.post('/api/events', function (req, res) {
    let data = req.body;
    let organizerId = res.locals.organizerId;

    db.addEvent(data.name, data.category, data.description, data.startDate, data.startTime, data.endDate, data.endTime, organizerId, data.status, data.capacity, data.ccaPoints, data.venue)
        .then(function (response) {
            res.status(200).json({ "message": response });
        })
        .catch(function (error) {
            res.status(500).json({ "message": error.message });
        });
})

router.post('/api/organizers', function (req, res) {
    let data = req.body;

    db.addOrganizer(data.name, data.email, data.password, data.role, data.organizerType)
        .then(function (response) {
            res.status(200).json({ "message": response });
        })
        .catch(function (error) {
            res.status(500).json({ "message": error.message });
        });
})

router.post('/api/students', function (req, res) {
    let data = req.body;

    db.addStudent(data.name, data.email, data.adminNo, data.course)
        .then(function (response) {
            res.status(200).json({ "message": response });
        })
        .catch(function (error) {
            res.status(500).json({ "message": error.message });
        });
})

router.post('/api/addAct', function (req, res) {
    let data = req.body;
    let organizerId = res.locals.organizerId;

    db.addActivity(data.activityName, data.category, data.description, data.startDate, data.startTime, data.endDate, data.endTime, data.status, data.capacity, data.ccaPoints, data.venue, data.event, organizerId)
        .then(function (response) {
            res.status(200).json({ "message": response });
        })
        .catch(function (error) {
            res.status(500).json({ "message": error.message });
        });
})

router.post('/api/Reg', function (req, res) {
    let data = req.body;
    let organizerId = res.locals.organizerId;

    db.addRegistration(data.attendee, data.activityId, data.registrationDate, data.attendanceStatus, data.pointsAwarded)
        .then(function (response) {
            res.status(200).json({ "message": response });
        })
        .catch(function (error) {
            res.status(500).json({ "message": error.message });
        });
})
///////////////////////////////////////////////////////////////////////////////////
//2. Record Retrieval & Search
router.post('/api/events/search/', function (req, res) {
    let value = req.body.category;
    db.searchEvent(value)
        .then(function (response) {
            res.status(200).json(response);
        })
        .catch(function (error) {
            res.status(500).json({ "message": error.message });
        });
})

router.get('/api/students/Adminno/:Adminno', function (req, res) {
    let value = req.params.Adminno;
    db.getStudentByAdminno(value)
        .then(function (response) {
            res.status(200).json(response);
        })
        .catch(function (error) {
            res.status(500).json({ "message": error.message });
        });
})
///////////////////////////////////////////////////////////////////////////////////
//3. Record Modification
router.put('/api/events/:id', function (req, res) {
    let id = req.params.id;
    let data = req.body;
    let organizerId = res.locals.organizerId;

    db.getEventById(id)
        .then(function (response) {
            if (!response) {
                res.status(200).json({ "message": "Unable to find record to update" });
            } else {
                if (!response.organizer._id.equals(organizerId)) {
                    res.status(403).json({ "message": "You are not authorized to perform this action." });
                }
                else {
                    db.updateEventById(id, { name: data.name })
                        .then(function (response) {
                            res.status(200).json(response);
                        })
                        .catch(function (error) {
                            res.status(500).json({ "message": error.message });
                        });
                }
            }
        })
        .catch(function (error) {
            res.status(500).json({ "message": error.message });
        });


})

///////////////////////////////////////////////////////////////////////////////////
//4.delete record
router.delete('/api/events/:id', function (req, res) {
    let id = req.params.id;
    let organizerId = res.locals.organizerId;

    db.getEventById(id)
        .then(function (response) {
            if (!response) {
                res.status(200).json({ "message": "Unable to find record to delete" });
            } else {
                if (!response.organizer._id.equals(organizerId)) {
                    res.status(403).json({ "message": "You are not authorized to perform this action." });
                }
                else {
                    db.deleteEventById(id)
                        .then(function (response) {
                            res.status(200).json({ "message": response });
                        })
                        .catch(function (error) {
                            res.status(500).json({ "message": error.message });
                        });

                }
            }
        })
        .catch(function (error) {
            res.status(500).json({ "message": error.message });
        });
})

///////////////////////////////////////////////////////////////////////////////////
//5.Authentication & Token Management
router.post('/api/organizers/login', function (req, res) {
    let value = req.body;
    db.getOrganizer(value.email, value.password)
        .then(function (response) {
            if (!response) {
                res.status(401).json({ "message": "Login unsuccessful. Please try again later." });
            }
            else {
                console.log("Login successful");
                let strToHash = response.email + Date.now();
                let token = crypto.createHash('md5').update(strToHash).digest('hex');
                db.updateToken(response._id, token)
                    .then(function (response) {
                        res.status(200).json({ 'message': 'Login successful', 'token': token });
                    })
                    .catch(function (error) {
                        res.status(500).json({ "message": error.message });
                    });
            }
        })
        .catch(function (error) {
            res.status(500).json({ "message": error.message });
        });
})

function authenticationCheck(req, res, next) {
    let token = req.query.token;
    if (!token) {
        res.status(401).json({ "message": "No tokens are provided." });
    } else {
        db.checkToken(token)
            .then(function (response) {
                if (response) {
                    res.locals.organizerId = response._id;
                    next();
                } else {
                    res.status(401).json({ "message": "Invalid token provided." });
                }
            })
            .catch(function (error) {
                res.status(500).json({ "message": error.message });
            });
    }
}

router.get('/api/organizer/logout', function (req, res) {
    //retrieve the id that was stored earlier in the middleware.
    let id = res.locals.organizerId;
    db.removeToken(id)
        .then(function (response) {
            res.status(200).json({ 'message': 'Logout successful' });
        })
        .catch(function (error) {
            res.status(500).json({ "message": error.message });
        })
})
///////////////////////////////////////////////////////////////////////////////////
//6. CCA Points 
router.get('/api/events/points/:value', function (req, res) {
    let value = req.params.value;
    db.getEventsWithCCAPoints({ ccaPoints: value })
        .then(function (response) {
            res.status(200).json(response);
        })
        .catch(function (error) {
            res.status(500).json({ "message": error.message });
        });
})


///////////////////////////////////////////////////////////////////////////////////
//7.Retrieve activity based on event 
router.get('/api/acty/get', function (req, res) {
    let value = req.body.eventId;
    db.searchActivity(value)
        .then(function (response) {
            res.status(200).json(response);
        })
        .catch(function (error) {
            res.status(500).json({ "message": error.message });
        });
})


module.exports = router;