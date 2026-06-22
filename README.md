# Core Learning - Learning Management System (LMS)

Core Learning is a modern, professional-grade Learning Management System (LMS) designed for corporate environments. The application enables users to discover, enroll in, and track progress across micro-certifications and training courses. Built with vanilla HTML, CSS, and JavaScript, the platform features an intuitive user interface and responsive design, making it accessible on any device.

## Features

This LMS provides the following functionality:

1. **User Profile Management**:
   - A user profile button in the header toggles a dropdown menu displaying user information, such as name and email.
   - The dropdown also includes a logout button for user convenience.

2. **Course Enrollment**:
   - Users can view a list of available courses.
   - Each course includes a description and an "Enroll" button.
   - When a course is selected, the user is enrolled in the course, and course details along with progress tracking are displayed.

3. **Progress Tracking**:
   - A progress tracking graph provides a visual representation of the user's progress in their enrolled courses.
   - The graph updates dynamically as the user makes progress in their courses.

## Technical Details

- **Frontend**: The application is built using plain HTML, CSS, and JavaScript with no external frameworks.
- **Architecture**: The platform consists of a single `index.html` file, linked to `styles.css` for styling and `app.js` for application logic.
- **Design**: The application uses a professional blue-white color scheme with Open Sans as the primary typography.
- **Responsive Design**: The layout is fully responsive, ensuring usability across desktop, tablet, and mobile devices.

## File Structure

```
project/
│
├── index.html        # Main entry point of the application
├── styles.css        # CSS file for visual styling
├── app.js            # JavaScript file containing application logic
└── README.md         # Project documentation (this file)
```

## How to Run

1. **Download or Clone the Repository**:
   ```bash
   git clone <repository-url>
   cd core-learning
   ```

2. **Open the Application**:
   - Locate the `index.html` file in the project directory.
   - Open it in any modern web browser (e.g., Chrome, Firefox, Edge).

3. **Start Exploring**:
   - Use the User Profile button to view or hide the user profile dropdown.
   - Enroll in a course by clicking the "Enroll" button next to any course.
   - View your progress in the "Your Progress" section, where the progress graph updates dynamically.

## Controls

Below is a summary of the interactive controls provided in the application:

1. **User Profile Button**:
   - **Location**: Top-right corner of the header.
   - **Action**: Toggles the user profile dropdown.
   - **Output**: Displays user profile information (name, email) and a logout button.

2. **Course Enrollment Button**:
   - **Location**: Inside each course card in the "Available Courses" section.
   - **Action**: Enrolls the user in the selected course.
   - **Output**: Displays course details and initializes the progress tracking graph for the enrolled course.

3. **Progress Tracking Graph**:
   - **Location**: "Your Progress" section.
   - **Action**: Updates dynamically as the user progresses through enrolled courses.
   - **Output**: Renders a visual representation of the user's progress.

## What This Demonstrates

This project showcases several front-end development best practices:

- **Clean and Maintainable Code**: The application structure separates concerns by using HTML for content, CSS for styling, and JavaScript for interactivity.
- **UI/UX Design**: A modern and aesthetically pleasing interface with a professional blue-and-white color scheme and responsive design principles.
- **Interactive Features**: Dynamic user interactions, such as dropdown toggles, course enrollment, and progress tracking, implemented using vanilla JavaScript.
- **Data-Driven Visualization**: A progress tracking graph that updates dynamically based on user interaction.

## Future Enhancements

While this version of Core Learning demonstrates essential functionality, future updates could include:

- Backend integration to persist user data and course progress.
- User authentication and role management.
- Additional course materials and assessments.
- Enhanced analytics for administrators to track user performance and engagement.

We hope you enjoy using Core Learning and find it to be a valuable resource for your corporate training needs. Happy learning!
