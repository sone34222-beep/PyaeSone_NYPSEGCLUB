## Project Title

**NYPSEGCLUB —  Event & CCA Event and Activity Management API** <br>
NYPSEGCLUB is a backend Web API and event management system designed for the School of Engineering (SEG) Club. The application allows CCA leaders and staff advisors to organize events, schedule activities, manage student registrations and track CCA participation. Built using Node.js, Express.js and MongoDB, the system centralizes event-related information and helps reduce manual administrative work. <br>
<br>

## Key Features

1. **Event Creation:** Allow authenticated organizers to create events with the event name, category, description, start and end dates and times, status, capacity, CCA points and venue. Each event is associated with the logged-in organizer. (`POST /api/events`)
2. **Student Record Management:** Create student records containing the student's name, email address, administration number and course. Retrieve student information using their administration number. (`POST /api/students`, `GET /api/students/Adminno/:Adminno`)
3. **Event Discovery & CCA Points Filtering:** Search events by category and retrieve events based on the CCA points value supplied by the user. This helps students identify relevant events and CCA participation opportunities. (`POST /api/events/search/`, `GET /api/events/points/:value`)
4. **Event Modification:** Allow authenticated organizers to update the name of an existing event using its event ID. The system checks event ownership before allowing the update. (`PUT /api/events/:id`)
5. **Event Deletion:** Allow organizers to delete their own event records using the event ID. An ownership check is performed to prevent organizers from deleting events belonging to other organizers. (`DELETE /api/events/:id`)
6. **Activity Scheduling & Retrieval:** Allow authenticated organizers to create activities linked to an existing event, including activity details, schedules, status, capacity, CCA points and venue. Retrieve activities associated with a specified event ID. (`POST /api/addAct`, `GET /api/acty/get`)
7. **Student Activity Registration & Participation Records:** Create registration records linking a student attendee to an activity. Store the registration date, attendance status and awarded CCA points as part of the registration record. (`POST /api/Reg`)
8. **Account Management & Authentication:** Create organizer accounts with their name, email, password, role and organizer type. Provide email-and-password login, token generation and validation, and logout through token removal. Authentication middleware protects selected routes. (`POST /api/organizers`, `POST /api/organizers/login`, `GET /api/organizer/logout`) <br>
<br>

## GitHub repository
https://github.com/sone34222-beep/PyaeSone_NYPSEGCLUB.git

## External APIs[^1] that you would like to use

1. **Data.gov.sg — Singapore Public Holidays API** (`https://data.gov.sg/api/action/datastore_search`)
   - **How it is used:** Accessed through an HTTP `GET` request via the proposed route `GET /api/holidays`. The API retrieves official Singapore public holiday dates using the relevant dataset from the Ministry of Manpower. Organizers can refer to these dates before scheduling events and activities to identify potential scheduling conflicts and improve event planning. The 2027 public holidays dataset will be used for events scheduled in 2027.
2. **Open-Meteo — Weather Forecast API** (`https://api.open-meteo.com/v1/forecast`)
   - **How it is used:** Accessed through an HTTP `GET` request via the proposed route `GET /api/weather`. Using the campus location coordinates, the API retrieves daily weather forecasts, including maximum and minimum temperatures and precipitation probability in Singapore time. This helps organizers plan outdoor activities such as orientation camps, sports events and team-building activities, and prepare alternative arrangements when necessary. Forecasts will be used for near-term event planning rather than long-term weather predictions. <br>
<br>

## External node modules[^1] that you would like to use

1. **`dayjs`** (`https://www.npmjs.com/package/dayjs`)
   - **How it is used:** Used to validate and standardize event and activity dates and times (`YYYY-MM-DD` and `HH:mm`). The `customParseFormat` plugin enables strict date validation. The module will help reject invalid dates, prevent new events from being scheduled in the past and ensure that the ending date and time are later than the starting date and time.
2. **`exceljs`** (`https://www.npmjs.com/package/exceljs`)
   - **How it is used:** Used to generate downloadable Excel reports containing student administration numbers, student names, activity names, attendance status and awarded CCA points. Authorized CCA leaders and staff advisors can use these reports to review participation records and reduce manual data entry. The reports will be generated using registration records and their related student and activity information from MongoDB. <br>
<br>

## References

- **Published Postman API Documentation:** *[Insert your published Postman documentation link here]*
- **Data.gov.sg Developer Guide:** https://guide.data.gov.sg/
- **Singapore Public Holidays Dataset Collection:** https://data.gov.sg/collections/691/view
- **Singapore Public Holidays for 2027:** https://data.gov.sg/datasets/d_0ba69fc6d56717ff0bf8083c6af3bb84/view
- **Data.gov.sg Dataset Search API Documentation:** https://guide.data.gov.sg/developer-guide/dataset-apis/search-and-filter-within-dataset
- **Open-Meteo Weather Forecast API Documentation:** https://open-meteo.com/en/docs
- **Day.js Documentation:** https://day.js.org/docs/en/installation/installation
- **Day.js CustomParseFormat Plugin:** https://day.js.org/docs/en/plugin/custom-parse-format
- **ExcelJS Documentation:** https://github.com/exceljs/exceljs
- **Mongoose Populate Documentation:** https://mongoosejs.com/docs/populate.html
- **Express.js Documentation:** https://expressjs.com/

### Declaration of Use of AI Tools

- **AI Tool Used:** ChatGPT (OpenAI)
- **Scope of Use:**
  - Brainstorming the application concept, project title and feature ideas for whether app should be staff-centered or student-centered.
  - Suggesting mock MongoDB schema structures and generating mock data for events, organizers, students, activities and registrations.
  - Recommending external APIs and supplementary Node.js modules relevant to the project.
  - Generating example integration code for the supplementary Node.js modules (`dayjs` and `exceljs`) which is not covered in class.
 <br>
<br>
<br>

:warning: This repository includes a .gitignore file which will not commit certain files or folders (especially the node_modules folder) for a Node.js project into the repository.  
**Please do not remove the .gitignore file as it will help to minimize the size of the project in the repository.**
<br>

[^1]: Note that you can still change them at the later stage of the project if you find new APIs or node modules.
