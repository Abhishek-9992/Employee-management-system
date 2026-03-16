
//    const employees= [
//     {
//       "id": 1,
//       "email": "employee1@example.com",
//       "password": "123"
//     },
//     {
//       "id": 2,
//       "email": "employee2@example.com",
//       "password": "123"
//     },
//     {
//       "id": 3,
//       "email": "employee3@example.com",
//       "password": "123"
//     },
//     {
//       "id": 4,
//       "email": "employee4@example.com",
//       "password": "123"
//     },
//     {
//       "id": 5,
//       "email": "employee5@example.com",
//       "password": "123"
//     }
//   ]


// const admin= [{
//     "id": 1,
//     "email": "admin@example.com",
//     "password": "123"
//   }]

// const employees = [
//   {
//     "id": 1,
//     "email": "employee1@example.com",
//     "password": "123",
//     "tasks": [
//       {
//         "active": true,
//         "newTask": true,
//         "completed": false,
//         "failed": false,
//         "title": "Prepare project report",
//         "description": "Create a detailed report for the Q3 project status.",
//         "date": "2025-09-05",
//         "category": "Documentation"
//       },
//       {
//         "active": false,
//         "newTask": false,
//         "completed": true,
//         "failed": false,
//         "title": "Fix login bug",
//         "description": "Resolve authentication issue for employee login.",
//         "date": "2025-08-28",
//         "category": "Development"
//       },
//       {
//         "active": false,
//         "newTask": false,
//         "completed": false,
//         "failed": true,
//         "title": "Client follow-up",
//         "description": "Call client regarding pending invoice payment.",
//         "date": "2025-08-25",
//         "category": "Communication"
//       }
//     ]
//   },
//   {
//     "id": 2,
//     "email": "employee2@example.com",
//     "password": "123",
//     "tasks": [
//       {
//         "active": true,
//         "newTask": true,
//         "completed": false,
//         "failed": false,
//         "title": "Design homepage layout",
//         "description": "Create wireframe and UI mockups for the new homepage.",
//         "date": "2025-09-06",
//         "category": "Design"
//       },
//       {
//         "active": false,
//         "newTask": false,
//         "completed": true,
//         "failed": false,
//         "title": "Database backup",
//         "description": "Perform a full database backup for safety.",
//         "date": "2025-08-20",
//         "category": "Maintenance"
//       },
//       {
//         "active": false,
//         "newTask": false,
//         "completed": false,
//         "failed": true,
//         "title": "Update API docs",
//         "description": "Revise outdated API documentation with new endpoints.",
//         "date": "2025-08-22",
//         "category": "Documentation"
//       },
//       {
//         "active": true,
//         "newTask": false,
//         "completed": false,
//         "failed": false,
//         "title": "Team meeting",
//         "description": "Weekly team sync to discuss ongoing projects.",
//         "date": "2025-09-04",
//         "category": "Meeting"
//       }
//     ]
//   },
//   {
//     "id": 3,
//     "email": "employee3@example.com",
//     "password": "123",
//     "tasks": [
//       {
//         "active": true,
//         "newTask": true,
//         "completed": false,
//         "failed": false,
//         "title": "Test payment gateway",
//         "description": "Run integration tests on the Razorpay sandbox.",
//         "date": "2025-09-07",
//         "category": "Testing"
//       },
//       {
//         "active": false,
//         "newTask": false,
//         "completed": true,
//         "failed": false,
//         "title": "Security audit",
//         "description": "Perform internal security audit for vulnerabilities.",
//         "date": "2025-08-18",
//         "category": "Security"
//       },
//       {
//         "active": false,
//         "newTask": false,
//         "completed": false,
//         "failed": true,
//         "title": "Prepare demo",
//         "description": "Get demo ready for client presentation.",
//         "date": "2025-08-24",
//         "category": "Presentation"
//       }
//     ]
//   },
//   {
//     "id": 4,
//     "email": "employee4@example.com",
//     "password": "123",
//     "tasks": [
//       {
//         "active": true,
//         "newTask": true,
//         "completed": false,
//         "failed": false,
//         "title": "Setup CI/CD pipeline",
//         "description": "Automate build and deploy process using GitHub Actions.",
//         "date": "2025-09-08",
//         "category": "DevOps"
//       },
//       {
//         "active": false,
//         "newTask": false,
//         "completed": true,
//         "failed": false,
//         "title": "Fix UI responsiveness",
//         "description": "Resolve responsive design issues on mobile.",
//         "date": "2025-08-27",
//         "category": "Design"
//       },
//       {
//         "active": false,
//         "newTask": false,
//         "completed": false,
//         "failed": true,
//         "title": "Server upgrade",
//         "description": "Upgrade server to latest stable version.",
//         "date": "2025-08-15",
//         "category": "Infrastructure"
//       },
//       {
//         "active": true,
//         "newTask": false,
//         "completed": false,
//         "failed": false,
//         "title": "Team onboarding",
//         "description": "Guide new hires through onboarding process.",
//         "date": "2025-09-03",
//         "category": "HR"
//       }
//     ]
//   },
//   {
//     "id": 5,
//     "email": "employee5@example.com",
//     "password": "123",
//     "tasks": [
//       {
//         "active": true,
//         "newTask": true,
//         "completed": false,
//         "failed": false,
//         "title": "Marketing campaign",
//         "description": "Launch September digital marketing campaign.",
//         "date": "2025-09-09",
//         "category": "Marketing"
//       },
//       {
//         "active": false,
//         "newTask": false,
//         "completed": true,
//         "failed": false,
//         "title": "SEO optimization",
//         "description": "Improve search ranking for company website.",
//         "date": "2025-08-21",
//         "category": "SEO"
//       },
//       {
//         "active": false,
//         "newTask": false,
//         "completed": false,
//         "failed": true,
//         "title": "Event planning",
//         "description": "Organize company annual event.",
//         "date": "2025-08-30",
//         "category": "Event"
//       },
//       {
//         "active": true,
//         "newTask": false,
//         "completed": false,
//         "failed": false,
//         "title": "Social media content",
//         "description": "Plan weekly social media calendar.",
//         "date": "2025-09-04",
//         "category": "Content"
//       }
//     ]
//   }
// ];


// const admin = [
//   {
//     "id": 1,
//     "email": "admin@example.com",
//     "password": "123"
//   }
// ];


// export const setLocalStorage=()=>{
//   localStorage.setItem('employees',JSON.stringify(employees))
//   localStorage.setItem('admin',JSON.stringify(admin))
// }

// export const getLocalStorage=()=>{
//   const employees=JSON.parse(localStorage.getItem('employees'));
//   const admin=JSON.parse(localStorage.getItem('admin'));

//   return {employees,admin}
// }



const employees = [
  {
    id: 1,
    firstname: "Aarav",
    email: "aarav@e.com",
    password: "123",
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        title: "Prepare project report",
        description: "Create a detailed report for the Q3 project status.",
        date: "2025-09-05",
        category: "Documentation"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        title: "Fix login bug",
        description: "Resolve authentication issue for employee login.",
        date: "2025-08-28",
        category: "Development"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        title: "Client follow-up",
        description: "Call client regarding pending invoice payment.",
        date: "2025-08-25",
        category: "Communication"
      }
    ],
    taskStats: {
      activeCount: 1,
      newTaskCount: 1,
      completedCount: 1,
      failedCount: 1
    }
  },
  {
    id: 2,
    firstname: "Sneha",
    email: "employee2@example.com",
    password: "123",
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        title: "Design homepage layout",
        description: "Create wireframe and UI mockups for the new homepage.",
        date: "2025-09-06",
        category: "Design"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        title: "Database backup",
        description: "Perform a full database backup for safety.",
        date: "2025-08-20",
        category: "Maintenance"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        title: "Update API docs",
        description: "Revise outdated API documentation with new endpoints.",
        date: "2025-08-22",
        category: "Documentation"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        title: "Team meeting",
        description: "Weekly team sync to discuss ongoing projects.",
        date: "2025-09-04",
        category: "Meeting"
      }
    ],
    taskStats: {
      activeCount: 2,
      newTaskCount: 1,
      completedCount: 1,
      failedCount: 1
    }
  },
  {
    id: 3,
    firstname: "Vikram",
    email: "employee3@example.com",
    password: "123",
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        title: "Test payment gateway",
        description: "Run integration tests on the Razorpay sandbox.",
        date: "2025-09-07",
        category: "Testing"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        title: "Security audit",
        description: "Perform internal security audit for vulnerabilities.",
        date: "2025-08-18",
        category: "Security"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        title: "Prepare demo",
        description: "Get demo ready for client presentation.",
        date: "2025-08-24",
        category: "Presentation"
      }
    ],
    taskStats: {
      activeCount: 1,
      newTaskCount: 1,
      completedCount: 1,
      failedCount: 1
    }
  },
  {
    id: 4,
    firstname: "Meera",
    email: "employee4@example.com",
    password: "123",
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        title: "Setup CI/CD pipeline",
        description: "Automate build and deploy process using GitHub Actions.",
        date: "2025-09-08",
        category: "DevOps"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        title: "Fix UI responsiveness",
        description: "Resolve responsive design issues on mobile.",
        date: "2025-08-27",
        category: "Design"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        title: "Server upgrade",
        description: "Upgrade server to latest stable version.",
        date: "2025-08-15",
        category: "Infrastructure"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        title: "Team onboarding",
        description: "Guide new hires through onboarding process.",
        date: "2025-09-03",
        category: "HR"
      }
    ],
    taskStats: {
      activeCount: 2,
      newTaskCount: 1,
      completedCount: 1,
      failedCount: 1
    }
  },
  {
    id: 5,
    firstname: "Rohan",
    email: "employee5@example.com",
    password: "123",
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        title: "Marketing campaign",
        description: "Launch September digital marketing campaign.",
        date: "2025-09-09",
        category: "Marketing"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        title: "SEO optimization",
        description: "Improve search ranking for company website.",
        date: "2025-08-21",
        category: "SEO"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        title: "Event planning",
        description: "Organize company annual event.",
        date: "2025-08-30",
        category: "Event"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        title: "Social media content",
        description: "Plan weekly social media calendar.",
        date: "2025-09-04",
        category: "Content"
      }
    ],
    taskStats: {
      activeCount: 2,
      newTaskCount: 1,
      completedCount: 1,
      failedCount: 1
    }
  }
];


const admin = [
  {
    "id": 1,
    "email": "admin@example.com",
    "password": "123"
  }
];

export const setLocalStorage=()=>{
  localStorage.setItem('employees',JSON.stringify(employees))
  localStorage.setItem('admin',JSON.stringify(admin))
}

export const getLocalStorage=()=>{
  const employees=JSON.parse(localStorage.getItem('employees'));
  const admin=JSON.parse(localStorage.getItem('admin'));

  return {employees,admin}
}


