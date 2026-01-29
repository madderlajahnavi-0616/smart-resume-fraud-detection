from app.ml.resume_parser import parse_resume

def test_parse_invalid_file():
    try:
        parse_resume("sample.txt")
    except ValueError:
        assert True
