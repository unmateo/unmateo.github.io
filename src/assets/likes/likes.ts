import { Like } from './../../app/models/like.model';

export const likes: Like[] = [
    {
        what: "Python",
        whys: "Easy, open source, great community.",
        link: "https://www.python.org/",
        tags: ["SOFTWARE"],
        icon: 'python.png'
    }, {
        what: "FastAPI",
        whys: "The easiest and cleanest framework to develop a python API.",
        link: "https://fastapi.tiangolo.com/",
        tags: ["PYTHON", "SOFTWARE"],
        icon: 'fastapi.png'
    }, {
        what: "Pydantic",
        whys: "Nicest way of modeling and validating data in python.",
        link: "https://pydantic-docs.helpmanual.io/",
        tags: ["PYTHON", "SOFTWARE"],
        icon: 'pydantic.png'
    }, {
        what: "Pytest",
        whys: "Simplest way of testing python apps.",
        link: "https://docs.pytest.org/en/stable/",
        tags: ["PYTHON", "SOFTWARE", "TESTING"],
        icon: 'pytest.png'
    }, {
        what: "SQLAlchemy",
        whys: "The most complete python SQL toolkit and ORM.",
        link: "https://www.sqlalchemy.org/",
        tags: ["PYTHON", "SOFTWARE"],
        icon: 'sqlalchemy.png'
    }, {
        what: "Docker",
        whys: "Allows you to easily control and replicate your app's environment.",
        link: "https://www.docker.com/",
        tags: ["SOFTWARE"],
        icon: 'docker.png'
    }, {
        what: "DEV",
        whys: "Great community of software developers.",
        link: "https://dev.to/",
        tags: ["BLOG", "WEBSITE"],
        icon: 'dev.png'
    }, {
        what: "Angular",
        whys: "Great frontend framework.",
        link: "https://angular.io/",
        tags: ["FRONTEND", "WEB", "SOFTWARE"],
        icon: 'angular.png'
    }
]
