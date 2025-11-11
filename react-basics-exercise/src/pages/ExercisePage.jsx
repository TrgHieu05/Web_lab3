import { useParams } from 'react-router-dom'
import UserProfile from '../UserProfile.jsx'
import Counter from '../Counter.jsx'
import Login from '../Login.jsx'
import Card from '../Card.jsx'
import Accordion from '../Accordion.jsx'
import TodoApp from '../todo/TodoApp.jsx'

export default function ExercisePage() {
  const { id } = useParams()
  const exerciseId = Number(id)

  const user1 = {
    name: 'John Doe',
    email: 'john.doe@example.com',
    avatarUrl:
      'https://www.bing.com/th/id/OGC.bd74b22aa66fa0879453e0b709316b5a?o=7&cb=ucfimgc2&pid=1.7&rm=3&rurl=https%3a%2f%2fmedia.tenor.com%2fzgMEYLF_auwAAAAC%2fcat-meme.gif&ehk=pQOOfPZ%2fvnid2amkhP5q1WfCDrNOExUGMU5MEK1xLAs%3d',
    imageSize: 90,
  }

  const user2 = {
    name: 'Jane Smith',
    email: 'jane.smith@example.com',
    avatarUrl:
      'https://www.bing.com/th/id/OGC.3e2b39be62aaceca083a0dddd46ca6d8?o=7&cb=ucfimgc2&pid=1.7&rm=3&rurl=https%3a%2f%2fmedia1.tenor.com%2fm%2fkBDMplHmLb8AAAAC%2fcat-cat-meme.gif&ehk=N%2brwGuSARR2Y3%2bGt7WAYWCaTGmvXH1Iu%2b5VjALnuu08%3d',
    imageSize: 90,
  }

  const user3 = {
    name: 'Miss Yor',
    email: 'miss.yor@example.com',
    avatarUrl:
      'https://www.bing.com/th/id/OGC.34f3ad59193351a826c511a26dbfa397?o=7&cb=ucfimgc2&pid=1.7&rm=3&rurl=https%3a%2f%2fstatic.wikia.nocookie.net%2f8dc2e382-9681-4199-bf80-551e559add1e%2fscale-to-width%2f755&ehk=bM%2fWptIUDOoYeW3AZp%2fzb5n9AdsS9is0Ld30SO058hw%3d',
    imageSize: 90,
  }

  const accordionItems = [
    {
      label: 'What is React?',
      content: (
        <p>
          React is a free and open-source front-end JavaScript library for
          building user interfaces based on UI components.
        </p>
      ),
    },
    {
      label: 'Why use Lifting State Up?',
      content: (
        <p>
          Several components can share state. Lift the shared state to their
          closest common ancestor.
        </p>
      ),
    },
    {
      label: 'Controlled components?',
      content: (
        <p>
          Controlled components are inputs whose values are driven by React
          state.
        </p>
      ),
    },
  ]

  const renderContent = () => {
    switch (exerciseId) {
      case 1:
        return (
          <div>
            <blockquote> Describe the difference between an imperative and a declarative approach to UI development.</blockquote>
            <p><b>Imperative:</b> This is when you specify the steps to achieve a result, one by one.</p>
            <p>Coffee example: "Go out the door, turn right, walk 200 meters to the coffee shop, line up, order a hot Americano, pay 50,000 VND, wait to receive the drink, and bring it back to me.</p>
            <p><b>Declarative:</b> This is when you specify the result you want, without worrying about how to achieve it.</p>
            <p>Coffee example: "I want a hot Americano."</p>

            <blockquote>List three key benefits of using a component-based architecture. For each benefit, briefly explain why it is advantageous for developing applications.</blockquote>
            <p><b>Benefits of using a component-based architecture:</b></p>
            <ul>
              <li><i><b>Reusability:</b></i> Components can be reused in different parts of the application</li>
              <li><i><b>Modularity:</b></i> Components are self-contained units and encapsulating its own logic and UI, making it easier to locate issues, update features, and modify behavior without affecting unrelated parts.</li>
              <li><i><b>Scalability:</b></i> As the application grows, components can be easily added or removed without restructuring the entire codebase</li>
            </ul>

            <blockquote> Explain the role of the Virtual DOM. How does the "reconciliation" process help improve application performance compared to manipulating the real DOM directly? </blockquote>
            <p>It provides a lightweight, fast-to-update structure where UI changes can be computed efficiently before applying them to the real DOM.</p>
            <p><b>Reconcilation: </b>Compares the previous Virtual DOM tree with the new one to identify exactly what changed. Instead of updating the entire real DOM, only the part of required updates is applied =&gt; better performance.</p>
          </div>
        )

      case 2:
        return (
          <div style={{ display: 'flex', gap: '40px', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
            <div style={{ display: 'flex', gap: '20px', flexDirection: 'row', justifyContent: 'center', alignItems: 'center' }}>
              <img 
                src="/ex2-index.jpg" 
                alt="Exercise 2 - Index"
                style={{ 
                  width: '50%',
                  height: 'auto',
                  border: '1px solid #ccc',
                  borderRadius: '8px',
                }}
              />
              <p>index.html: This is the only HTML "shell" file of the application. Your entire React application will be "injected" into an element inside this file</p>
            </div>

            <div style={{ display: 'flex', gap: '20px', flexDirection: 'row', justifyContent: 'center', alignItems: 'center' }}>
              <p>src/main.jsx: This is the entry point of the React application. This file will find the #root element in index.html and render the main component of the application (usually App.jsx) inside i</p>              
              <img 
                src="/ex2-main.jpg" 
                alt="Exercise 2 - Main"
                style={{ 
                  width: '50%',
                  height: 'auto',
                  border: '1px solid #ccc',
                  borderRadius: '8px',
                }}
              />
            </div>

            <div style={{ display: 'flex', gap: '20px', flexDirection: 'row', justifyContent: 'center', alignItems: 'center' }}>
              <img 
                src="/ex2-app.jpg" 
                alt="Exercise 2 - App"
                style={{ 
                  width: '50%',
                  height: 'auto',
                  border: '1px solid #ccc',
                  borderRadius: '8px',
                }}
              />
              <p>src/App.jsx: This is the root component of the application. It acts as a "container" for all other components.</p>
            </div>
          </div>
        )
      case 3:
        return (
          <div>
            <UserProfile UserData={user1} />
          </div>
        )
      case 4:
        return (
          <div>
            <UserProfile UserData={user1} />
            <UserProfile UserData={user2} />
            <UserProfile UserData={user3} />
          </div>
        )
      case 5:
        return (
          <div>
            <Counter />
            <blockquote>Imagine you want to add a button inside the UserProfile component that toggles the user's online status (displaying "Online" or "Offline"). Would you use props (from proptypes) or state to manage the online status ?</blockquote>
            <p><b>Use state</b></p>
            <p>The online/offline status is an internal, changeable value owned by the UserProfile component. State is designed for data that the component manages and updates over time. Props are for receiving data from a parent and should not be mutated by the component itself.</p>
          </div>
        )
      case 6:
        return <Login />
      case 7:
        return (
          <div>
            <Card title="Sample Card">
              <p>This is the content wrapped by the card component.</p>
            </Card>
            <Accordion items={accordionItems} />
          </div>
        )

      case 8:
        return (
          <div>
            <img 
              src="/ex8-counter.jpg" 
              alt="Exercise 8 - Counter"
              style={{ 
                width: '50%',
                height: 'auto',
                border: '1px solid #ccc',
                borderRadius: '8px',
               }}
            />
            <p><b>When interacting with the Counter: </b>Only the Counter component (and its child components, if any) will re-render. This is because the count state belongs solely to the Counter, so when it changes, React only needs to re-render that component.</p>
            <hr></hr>
            <img 
              src="/ex8-login.jpg" 
              alt="Exercise 8 - Login"
              style={{ 
                width: '50%',
                height: 'auto',
                border: '1px solid #ccc',
                borderRadius: '8px',
               }}
            />
            <p><b>When typing into the Login form: </b>Only the Login component (and its child components) will re-render. Similarly, the username or password state belongs to Login, so each time a key is pressed (state changes), only that component needs to update the UI.</p>
          </div>
        )
      case 9:
        return <TodoApp />
      default:
        return (
          <p>
            Trang nội dung cho Exercise {id}. Bạn sẽ thêm nội dung sau.
          </p>
        )
    }
  }

  return (
    <div className="exercise-page">
      <h1>Exercise {id}</h1>
      {renderContent()}
    </div>
  )
}