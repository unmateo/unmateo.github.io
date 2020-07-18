import { Like } from "./../models/like.model";

export const likes: Like[] = [
    {
        what: "Python",
        whys: "Easy, open source, great community.",
        link: "https://www.python.org/",
        tags: ["PYTHON", "SOFTWARE"]
    }, {
        what: "FastAPI",
        whys: "The easiest and cleanest framework to develop a python API.",
        link: "https://fastapi.tiangolo.com/",
        tags: ["PYTHON", "SOFTWARE"]
    }, {
        what: "Pydantic",
        whys: "Nicest way of modeling and validating data in python.",
        link: "https://pydantic-docs.helpmanual.io/",
        tags: ["PYTHON", "SOFTWARE"]
    }, {
        what: "Pytest",
        whys: "Simplest way of testing python apps.",
        link: "https://docs.pytest.org/en/stable/",
        tags: ["PYTHON", "SOFTWARE"]
    }, {
        what: "Docker",
        whys: "Allows you to easily control and replicate your app's environment.",
        link: "https://www.docker.com/",
        tags: ["DOCKER", "SOFTWARE"]
    }, {
        what: "DEV",
        whys: "Great community of software developers.",
        link: "https://dev.to/",
        tags: ["BLOG", "WEBSITE"]
    }
]
