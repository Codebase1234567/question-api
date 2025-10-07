GET '/categories'
GET '/categories/catid/questions'
GET '/questions/qstid'
GET '/questions/page/pageno'


## The endpoints are grouped by resource

`GET '/categories'`  
This endpoint lists all the categories and no additional parameter,data or arguement is needed.
Returns  a json response with one key categories . This key contains an object with id of the category and the category as key value pair e.g '2' is the id of "Art"
{
    'categories': { '1' : "Science",
    '2' : "Art",
    '3' : "Geography",
    '4' : "History",
    '5' : "Entertainment",
    '6' : "Sports" }
}
### ####################################################################


`GET '/questions/page/pageno'`
This endpoint  gets questions in pages. Each page contains 5 questions. To specify the page you want or go to a paerticular page , you set the pageno keyword in the endpoint above to the desired number e.g pageno=2 gets questions in page 2
Returns a json response with 3 keys questions,totalQuestions and categories .
`questions` key returns the questions 
`totalQuestions` key returns the total questions available on the database
`categories` key returns all the categories available in which th question are grouped under


{
    'questions': [
        {
            'id': 1,
            'question': 'This is a question',
            'answer': 'This is an answer',
            'difficulty': 5,
            'category': 2
        },
    ],
    'totalQuestions': 100,
    'categories': { '1' : "Science",
    '2' : "Art",
    '3' : "Geography",
    '4' : "History",
    '5' : "Entertainment",
    '6' : "Sports" },
    
}

########################################################################33


`GET '/categories/${id}/questions'`
This endpoint gets questions under a particular category using the id specified .
{ '1' : "Science",
    '2' : "Art",
    '3' : "Geography",
    '4' : "History",
    '5' : "Entertainment",
    '6' : "Sports" } 
this are the categories and their ids . So specifying the id 3 gets questions under Geography
The id in the endpoint above should be replaced with a number from 1 to 6 as shown above
Returns a json response with 3 keys questions,totalQuestions and currentCategory.
{
    'questions': [
        {
            'id': 1,
            'question': 'This is a question',
            'answer': 'This is an answer',
            'difficulty': 5,
            'category': 4
        },
    ],
    'totalQuestions': 100,
    
}

### ####################################################################


`GET '/questions/${id}'`
This endpoint  gets one question from the database using the id in the endpoint to know which question to get
E.g GET '/questions/4' gets a question with the id 4 from the database
Returns no data

{
    'questions': [
        {
            'id': 1,
            'question': 'This is a question',
            'answer': 'This is an answer',
            'difficulty': 5,
            'category': 4
        },
    ],
    
    
}