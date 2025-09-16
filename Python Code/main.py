from time import sleep

print()
print("Welcome to Programming Quiz ! 😎")
sleep(0.8)
print("Failing to answer or Typo =  -0.25 marking")
sleep(0.8)
print("All the best champ..!!")
sleep(0.8)
print()

quizData = {
    "What is the correct way to start a comment in Python?":{
        "options":["// This is a comment", "<!-- This is a comment -->" , "# This is a comment", "/* This is a comment */"],
        "answer": "# This is a comment"
    },

    "Which of the following is an immutable data type in Python?":{
        "options":["List","Dictionary","Tuple","Set"],
        "answer": "Tuple"
    },

    "What is the output of print('Hello' * 3)?":{
        "options":["HelloHelloHello","Hello3","3Hello","Error"],
        "answer":"HelloHelloHello",
    },

    "Which built-in function is used to get the length of a list in Python?":{
        "options":["count()","size()","length()","len()"],
        "answer":"len()",
    },

    "What is the default return value of a Python function that doesn’t have a return statement?":{
        "options":["0","None","False","Empty string"],
        "answer":"None",
    },

    "Which of the following is NOT a valid Python keyword?":{
        "options":["pass","eval","return","lambda"],
        "answer":"eval",
    },

    "What will be the output of print(2**3)?":{
        "options":["5","6","8","9"],
        "answer":"8",
    },

    "Which of the following is used to define a block of code in Python?":{ 
        "options":["Braces {}","Parentheses ()","Indentation","Semicolon ;"],
        "answer":"Indentation",
    },

    "What will type([]) return in Python?":{ 
        "options":["<class 'dict'>","<class 'list'>","<class 'tuple'>","<class 'set'>"],
        "answer":"<class 'list'>",
    },

    "Which of the following is the correct file extension for Python files?":{  
        "options":[".pyth",".pt",".py",".pyt"],
        "answer":".py",
    },
}

user_score = 0

print()
for question,data in quizData.items():

    print(question)
    for i,option in enumerate(data["options"] , start=1):
        print(f"{i}. {option}")

    while True:
        try:
            user_input = int(input("Enter your choice: ")) - 1
            if user_input not in range(len(data["options"])):
                print("Please enter a valid option number.")
                continue
            break
        except ValueError:
            print("Invalid input! Enter a number only.")
    print("--------------")


    chosen_answer = data["options"][user_input]
    if chosen_answer.lower() == data["answer"].lower():
        user_score = user_score + 1
    else:
        user_score = user_score - 0.25

print()
print(f"Your score : {user_score}")
if(user_score == len(quizData)):
    print("Great Work Buddy ❤️")
    print("You are a Python Champ!")

elif(user_score>=7):
    print("Great job 🤪")
    print("You are almost there")


elif(user_score>=5):
    print("Keep Practicing!")

else:
    print("Keep Practicing!")
