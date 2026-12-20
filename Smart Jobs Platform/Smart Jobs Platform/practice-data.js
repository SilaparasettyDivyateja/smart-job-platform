var IT_COMPANIES = [
  {id:'tcs',       name:'TCS',       logo:'Tcs.png',        color:'#0052CC'},
  {id:'infosys',   name:'Infosys',   logo:'infosys.png',    color:'#007CC2'},
  {id:'wipro',     name:'Wipro',     logo:'wipro.png',      color:'#5C068C'},
  {id:'cognizant', name:'Cognizant', logo:'cognizant .png', color:'#1A73E8'},
  {id:'accenture', name:'Accenture', logo:'Accenture .png', color:'#A100FF'},
  {id:'capgemini', name:'Capgemini', logo:'capgemini.png',  color:'#003087'},
  {id:'ibm',       name:'IBM',       logo:'IBM.png',        color:'#006699'},
  {id:'oracle',    name:'Oracle',    logo:'Oracle .png',    color:'#F80000'},
  {id:'google',    name:'Google',    logo:'google.png',     color:'#4285F4'},
  {id:'microsoft', name:'Microsoft', logo:'Microsoft .png', color:'#00A4EF'},
  {id:'amazon',    name:'Amazon',    logo:'amazon .png',    color:'#FF9900'},
  {id:'deloitte',  name:'Deloitte',  logo:'deloitte.png',   color:'#86BC25'}
];
var NONIT_COMPANIES = [
  {id:'tcs',       name:'TCS',       logo:'Tcs.png',        color:'#0052CC'},
  {id:'infosys',   name:'Infosys',   logo:'infosys.png',    color:'#007CC2'},
  {id:'wipro',     name:'Wipro',     logo:'wipro.png',      color:'#5C068C'},
  {id:'accenture', name:'Accenture', logo:'Accenture .png', color:'#A100FF'},
  {id:'capgemini', name:'Capgemini', logo:'capgemini.png',  color:'#003087'},
  {id:'ibm',       name:'IBM',       logo:'IBM.png',        color:'#006699'},
  {id:'deloitte',  name:'Deloitte',  logo:'deloitte.png',   color:'#86BC25'},
  {id:'amazon',    name:'Amazon',    logo:'amazon .png',    color:'#FF9900'}
];

var ROLES = {
  IT: [
    {id:'swe',    name:'Software Engineer',   icon:'fa-code',         papers:4, mocks:5},
    {id:'da',     name:'Data Analyst',        icon:'fa-chart-bar',    papers:4, mocks:5},
    {id:'devops', name:'DevOps Engineer',     icon:'fa-server',       papers:4, mocks:5},
    {id:'qa',     name:'QA / Test Engineer',  icon:'fa-bug',          papers:4, mocks:5},
    {id:'cloud',  name:'Cloud Engineer',      icon:'fa-cloud',        papers:4, mocks:5},
    {id:'ba',     name:'Business Analyst',    icon:'fa-project-diagram', papers:4, mocks:5},
    {id:'prog',   name:'Programming',         icon:'fa-terminal',     papers:4, mocks:5}
  ],
  NonIT: [
    {id:'hr',      name:'HR Executive',        icon:'fa-users',        papers:4, mocks:5},
    {id:'sales',   name:'Sales Executive',     icon:'fa-handshake',    papers:4, mocks:5},
    {id:'finance', name:'Finance Analyst',     icon:'fa-rupee-sign',   papers:4, mocks:5},
    {id:'ops',     name:'Operations Manager',  icon:'fa-cogs',         papers:4, mocks:5},
    {id:'mkt',     name:'Marketing Executive', icon:'fa-bullhorn',     papers:4, mocks:5},
    {id:'consult', name:'Business Consultant', icon:'fa-briefcase',    papers:4, mocks:5}
  ]
};

var QB = {};

QB['generic_swe'] = {
  papers: [
    {
      title:'Software Engineer - Data Structures & Algorithms',
      year:'2023', duration:40, topic:'DSA',
      questions:[
        {q:'What is the time complexity of binary search?',opts:['O(n)','O(log n)','O(n log n)','O(1)'],ans:1,exp:'Binary search halves the search space each step Ã¢â€ â€™ O(log n)'},
        {q:'Which data structure uses LIFO order?',opts:['Queue','Stack','Linked List','Heap'],ans:1,exp:'Stack = Last In First Out'},
        {q:'What is the worst-case time complexity of QuickSort?',opts:['O(n log n)','O(n)','O(nÃ‚Â²)','O(log n)'],ans:2,exp:'QuickSort worst case (already sorted) = O(nÃ‚Â²)'},
        {q:'Which traversal visits root first?',opts:['Inorder','Postorder','Preorder','Level order'],ans:2,exp:'Preorder: Root Ã¢â€ â€™ Left Ã¢â€ â€™ Right'},
        {q:'What is a hash collision?',opts:['Two keys map to same index','Hash table is full','Key not found','Null pointer'],ans:0,exp:'Collision = two different keys produce the same hash index'},
        {q:'Linked list vs array: which has O(1) insertion at head?',opts:['Array','Linked List','Both','Neither'],ans:1,exp:'Linked list head insertion is O(1); array requires shifting'},
        {q:'What does DFS use internally?',opts:['Queue','Stack','Heap','Array'],ans:1,exp:'DFS uses a stack (or recursion call stack)'},
        {q:'What is the space complexity of merge sort?',opts:['O(1)','O(log n)','O(n)','O(nÃ‚Â²)'],ans:2,exp:'Merge sort needs O(n) auxiliary space for merging'},
        {q:'Which is NOT a stable sorting algorithm?',opts:['Merge Sort','Bubble Sort','Quick Sort','Insertion Sort'],ans:2,exp:'QuickSort is not stable by default'},
        {q:'What is a min-heap property?',opts:['Parent > children','Parent < children','All nodes equal','Leaf nodes smallest'],ans:1,exp:'Min-heap: every parent node is smaller than its children'}
      ]
    },
    {
      title:'Software Engineer - OOP & Design Patterns',
      year:'2023', duration:35, topic:'OOP',
      questions:[
        {q:'Which OOP principle hides internal implementation?',opts:['Inheritance','Polymorphism','Encapsulation','Abstraction'],ans:2,exp:'Encapsulation bundles data and methods, hiding internal details'},
        {q:'Which design pattern ensures a single instance?',opts:['Factory','Observer','Singleton','Decorator'],ans:2,exp:'Singleton restricts class instantiation to one object'},
        {q:'What is method overriding?',opts:['Same method name different params','Child redefines parent method','Static method','Constructor'],ans:1,exp:'Overriding = subclass provides specific implementation of parent method'},
        {q:'Which pattern notifies multiple objects of state changes?',opts:['Singleton','Factory','Observer','Strategy'],ans:2,exp:'Observer pattern: subject notifies all registered observers'},
        {q:'What is an abstract class?',opts:['Cannot be instantiated','Has no methods','Only static methods','Final class'],ans:0,exp:'Abstract class cannot be instantiated directly; must be subclassed'},
        {q:'What is the difference between interface and abstract class?',opts:['No difference','Interface has no implementation (traditionally)','Abstract class has no methods','Interface can be instantiated'],ans:1,exp:'Interface defines contract with no implementation; abstract class can have partial implementation'},
        {q:'Which principle states a class should have one reason to change?',opts:['Open/Closed','Liskov','Single Responsibility','Dependency Inversion'],ans:2,exp:'Single Responsibility Principle (SRP) from SOLID'},
        {q:'What is composition over inheritance?',opts:['Always use inheritance','Prefer combining objects over extending classes','Never use classes','Use only interfaces'],ans:1,exp:'Composition gives more flexibility than inheritance hierarchies'},
        {q:'What does the Factory pattern do?',opts:['Creates single instance','Creates objects without specifying exact class','Observes state','Decorates objects'],ans:1,exp:'Factory pattern delegates object creation to subclasses'},
        {q:'What is polymorphism?',opts:['One class one method','Same interface different behavior','Multiple inheritance','Data hiding'],ans:1,exp:'Polymorphism = same method name behaves differently based on object type'}
      ]
    },
    {
      title:'Software Engineer - Databases & SQL',
      year:'2022', duration:35, topic:'SQL/DB',
      questions:[
        {q:'What does ACID stand for?',opts:['Atomicity Consistency Isolation Durability','Access Control Index Data','None','Atomicity Concurrency Integrity Durability'],ans:0,exp:'ACID = Atomicity, Consistency, Isolation, Durability'},
        {q:'Which SQL clause filters groups?',opts:['WHERE','HAVING','GROUP BY','ORDER BY'],ans:1,exp:'HAVING filters after GROUP BY; WHERE filters individual rows'},
        {q:'What is a foreign key?',opts:['Primary key of same table','References primary key of another table','Unique key','Index'],ans:1,exp:'Foreign key creates a link between two tables'},
        {q:'What is normalization?',opts:['Speed up queries','Reduce data redundancy','Add indexes','Backup data'],ans:1,exp:'Normalization organizes data to minimize redundancy'},
        {q:'Which JOIN returns all rows from both tables?',opts:['INNER JOIN','LEFT JOIN','RIGHT JOIN','FULL OUTER JOIN'],ans:3,exp:'FULL OUTER JOIN returns all rows from both tables, with NULLs where no match'},
        {q:'What is an index in a database?',opts:['Stores data','Speeds up queries','Deletes records','Joins tables'],ans:1,exp:'Index is a data structure that speeds up data retrieval'},
        {q:'What is a primary key?',opts:['Can be NULL','Must be unique and NOT NULL','Can repeat','Optional'],ans:1,exp:'Primary key uniquely identifies each row and cannot be NULL'},
        {q:'What does SELECT DISTINCT do?',opts:['Selects all rows','Returns unique rows','Counts rows','Deletes duplicates'],ans:1,exp:'DISTINCT removes duplicate rows from the result set'},
        {q:'What is a stored procedure?',opts:['A table','Precompiled SQL code stored in DB','A view','An index'],ans:1,exp:'Stored procedure is a precompiled set of SQL statements'},
        {q:'What is the difference between DELETE and TRUNCATE?',opts:['No difference','DELETE is logged row by row; TRUNCATE removes all rows faster','TRUNCATE is slower','DELETE cannot have WHERE'],ans:1,exp:'DELETE logs each row deletion; TRUNCATE is faster and not row-logged'}
      ]
    },
    {
      title:'Software Engineer - System Design & Networks',
      year:'2022', duration:40, topic:'System Design',
      questions:[
        {q:'What is a load balancer?',opts:['Stores data','Distributes traffic across servers','Encrypts data','Monitors logs'],ans:1,exp:'Load balancer distributes incoming requests across multiple servers'},
        {q:'What is the purpose of caching?',opts:['Permanent storage','Speed up data access by storing frequently used data','Encrypt data','Backup'],ans:1,exp:'Cache stores frequently accessed data for faster retrieval'},
        {q:'What does REST stand for?',opts:['Representational State Transfer','Remote Execution Service Transfer','None','Real-time Event Streaming Technology'],ans:0,exp:'REST = Representational State Transfer, an architectural style for APIs'},
        {q:'What is a microservice?',opts:['A small database','Independent deployable service','UI component','Testing tool'],ans:1,exp:'Microservices are small, independently deployable services'},
        {q:'Which HTTP method is idempotent?',opts:['POST','PATCH','PUT','None'],ans:2,exp:'PUT is idempotent Ã¢â‚¬â€ same request always produces same result'},
        {q:'What is the OSI model?',opts:['A programming language','7-layer network communication model','Database model','Security framework'],ans:1,exp:'OSI = Open Systems Interconnection, a 7-layer networking model'},
        {q:'What does DNS do?',opts:['Encrypts traffic','Translates domain names to IP addresses','Stores files','Routes packets'],ans:1,exp:'DNS = Domain Name System, resolves hostnames to IP addresses'},
        {q:'What is a CDN?',opts:['Central Database Network','Content Delivery Network','Code Deployment Node','None'],ans:1,exp:'CDN distributes content geographically to reduce latency'},
        {q:'What is horizontal scaling?',opts:['Adding more power to existing server','Adding more servers','Reducing servers','Upgrading CPU'],ans:1,exp:'Horizontal scaling = adding more machines to handle load'},
        {q:'What is a message queue used for?',opts:['Store files','Decouple services and handle async communication','Encrypt messages','Monitor servers'],ans:1,exp:'Message queues enable async communication between services'}
      ]
    }
  ],
  mocks: [
    {
      title:'SWE Mock Test - Set A (Aptitude + DSA)',
      desc:'Aptitude, logical reasoning and core DSA questions',
      duration:45, level:'Medium',
      questions:[
        {q:'What is the output of: print(2**10)?',opts:['20','100','1024','512'],ans:2,exp:'2^10 = 1024'},
        {q:'Time complexity of accessing array element by index?',opts:['O(n)','O(log n)','O(1)','O(nÃ‚Â²)'],ans:2,exp:'Array index access is O(1) constant time'},
        {q:'A train 150m long passes a pole in 15s. Speed?',opts:['36 km/h','40 km/h','54 km/h','60 km/h'],ans:0,exp:'Speed = 150/15 = 10 m/s = 36 km/h'},
        {q:'Which sorting has best average O(n log n)?',opts:['Bubble','Selection','Merge','Insertion'],ans:2,exp:'Merge Sort consistently achieves O(n log n)'},
        {q:'What is recursion?',opts:['Loop','Function calling itself','Array traversal','Sorting'],ans:1,exp:'Recursion = function that calls itself with a base case'},
        {q:'If 15% of x = 20% of y, then x:y = ?',opts:['3:4','4:3','2:3','3:2'],ans:1,exp:'15x = 20y Ã¢â€ â€™ x/y = 20/15 = 4:3'},
        {q:'Which data structure is used for BFS?',opts:['Stack','Queue','Tree','Heap'],ans:1,exp:'BFS uses a Queue (FIFO)'},
        {q:'What is memoization?',opts:['Memory management','Caching function results','Garbage collection','Memory leak'],ans:1,exp:'Memoization caches results of expensive function calls to avoid recomputation'},
        {q:'Find LCM of 12 and 18:',opts:['24','36','48','72'],ans:1,exp:'LCM(12,18) = 36'},
        {q:'What is a pointer?',opts:['A variable storing a value','A variable storing a memory address','A function','A data type'],ans:1,exp:'Pointer stores the memory address of another variable'}
      ]
    },
    {
      title:'SWE Mock Test - Set B (OOP + Design)',
      desc:'Object-oriented programming and software design patterns',
      duration:45, level:'Medium',
      questions:[
        {q:'Which SOLID principle says classes should be open for extension but closed for modification?',opts:['Single Responsibility','Open/Closed','Liskov','Interface Segregation'],ans:1,exp:'Open/Closed Principle: open for extension, closed for modification'},
        {q:'What is dependency injection?',opts:['Creating objects inside class','Passing dependencies from outside','Inheriting from parent','Using static methods'],ans:1,exp:'DI = providing dependencies to a class from outside rather than creating them internally'},
        {q:'What is the difference between == and equals() in Java?',opts:['No difference','== compares references; equals() compares content','equals() compares references','== compares content'],ans:1,exp:'== checks reference equality; equals() checks value/content equality'},
        {q:'What is an interface in OOP?',opts:['A class with implementation','A contract defining method signatures','A final class','A static class'],ans:1,exp:'Interface defines a contract Ã¢â‚¬â€ method signatures without implementation'},
        {q:'What is the Builder pattern used for?',opts:['Creating single instance','Constructing complex objects step by step','Observing state changes','Decorating objects'],ans:1,exp:'Builder pattern constructs complex objects step by step'},
        {q:'What is method overloading?',opts:['Child redefines parent method','Same method name different parameters','Static method','Constructor overriding'],ans:1,exp:'Overloading = same method name with different parameter lists'},
        {q:'What is a constructor?',opts:['A method that destroys objects','A special method called when object is created','A static method','An abstract method'],ans:1,exp:'Constructor initializes an object when it is instantiated'},
        {q:'What is the Liskov Substitution Principle?',opts:['Classes should have one responsibility','Subtypes must be substitutable for their base types','Depend on abstractions','Segregate interfaces'],ans:1,exp:'LSP: objects of a subclass should be replaceable with objects of the parent class'},
        {q:'What is tight coupling?',opts:['Classes are independent','Classes are highly dependent on each other','Classes use interfaces','Classes are abstract'],ans:1,exp:'Tight coupling = classes are highly dependent, making changes difficult'},
        {q:'What is the purpose of the Facade pattern?',opts:['Create objects','Provide simplified interface to complex subsystem','Observe state','Decorate objects'],ans:1,exp:'Facade provides a simple interface to a complex set of subsystems'}
      ]
    },
    {
      title:'SWE Mock Test - Set C (Full Stack)',
      desc:'Frontend, backend, APIs and web technologies',
      duration:50, level:'Medium',
      questions:[
        {q:'What does HTML stand for?',opts:['Hyper Text Markup Language','High Text Machine Language','Hyper Transfer Markup Language','None'],ans:0,exp:'HTML = HyperText Markup Language'},
        {q:'What is the default HTTP port?',opts:['21','80','443','8080'],ans:1,exp:'HTTP uses port 80; HTTPS uses port 443'},
        {q:'Which is NOT a JavaScript framework?',opts:['React','Angular','Django','Vue'],ans:2,exp:'Django is a Python web framework'},
        {q:'What does JSON stand for?',opts:['JavaScript Object Notation','Java Standard Object Notation','JavaScript Online Notation','None'],ans:0,exp:'JSON = JavaScript Object Notation'},
        {q:'What is CORS?',opts:['A database','Cross-Origin Resource Sharing','A CSS framework','A testing tool'],ans:1,exp:'CORS controls how web pages request resources from different domains'},
        {q:'What is the purpose of a JWT?',opts:['Store passwords','Securely transmit information as JSON token','Encrypt database','Style web pages'],ans:1,exp:'JWT = JSON Web Token, used for authentication and information exchange'},
        {q:'What does async/await do in JavaScript?',opts:['Synchronous execution','Handle asynchronous operations more cleanly','Create loops','Define classes'],ans:1,exp:'async/await makes asynchronous code look and behave like synchronous code'},
        {q:'What is a RESTful API?',opts:['A database','API following REST architectural constraints','A programming language','A testing framework'],ans:1,exp:'RESTful API follows REST principles: stateless, resource-based, HTTP methods'},
        {q:'What is the purpose of package.json?',opts:['Store data','Define project metadata and dependencies','Style components','Configure database'],ans:1,exp:'package.json defines project info, scripts and npm dependencies'},
        {q:'What is Git used for?',opts:['Database management','Version control','UI design','Server management'],ans:1,exp:'Git is a distributed version control system'}
      ]
    },
    {
      title:'SWE Mock Test - Set D (Advanced DSA)',
      desc:'Advanced algorithms, graphs and dynamic programming',
      duration:50, level:'Hard',
      questions:[
        {q:'What is dynamic programming?',opts:['Random algorithm','Breaking problem into overlapping subproblems and caching results','Sorting algorithm','Graph traversal'],ans:1,exp:'DP solves complex problems by breaking into simpler overlapping subproblems'},
        {q:'What is the time complexity of Dijkstra\'s algorithm with a min-heap?',opts:['O(VÃ‚Â²)','O(E log V)','O(V log V)','O(EÃ‚Â²)'],ans:1,exp:'Dijkstra with min-heap = O((V+E) log V) Ã¢â€°Ë† O(E log V)'},
        {q:'What is a trie data structure used for?',opts:['Sorting numbers','Efficient string/prefix searching','Graph traversal','Hashing'],ans:1,exp:'Trie is a tree-like structure for efficient string prefix operations'},
        {q:'What is the difference between BFS and DFS?',opts:['No difference','BFS uses queue explores level by level; DFS uses stack explores depth first','DFS uses queue','BFS uses stack'],ans:1,exp:'BFS = breadth-first (queue, level by level); DFS = depth-first (stack, deep first)'},
        {q:'What is a segment tree used for?',opts:['Sorting','Range queries and updates efficiently','Graph shortest path','String matching'],ans:1,exp:'Segment tree handles range queries (sum, min, max) in O(log n)'},
        {q:'What is the knapsack problem?',opts:['Sorting problem','Optimization: maximize value within weight capacity','Graph problem','String problem'],ans:1,exp:'0/1 Knapsack: select items to maximize value without exceeding weight limit'},
        {q:'What is amortized analysis?',opts:['Worst case analysis','Average cost per operation over a sequence of operations','Best case analysis','Space analysis'],ans:1,exp:'Amortized analysis gives average performance per operation over a sequence'},
        {q:'What is a balanced BST?',opts:['BST with all leaves at same level','BST where height difference between subtrees is at most 1','BST with only left children','BST with only right children'],ans:1,exp:'Balanced BST maintains height balance to ensure O(log n) operations'},
        {q:'What is topological sorting?',opts:['Sorting numbers','Linear ordering of vertices in a DAG','Sorting strings','Heap sort'],ans:1,exp:'Topological sort orders vertices so every edge goes from earlier to later vertex'},
        {q:'What is the Floyd-Warshall algorithm used for?',opts:['Single source shortest path','All-pairs shortest path','Minimum spanning tree','Topological sort'],ans:1,exp:'Floyd-Warshall finds shortest paths between all pairs of vertices'}
      ]
    },
    {
      title:'SWE Mock Test - Set E (Company Simulation)',
      desc:'Full simulation: aptitude + coding logic + system design',
      duration:60, level:'Hard',
      questions:[
        {q:'What is the output of: x=[1,2,3]; print(x[-1])?',opts:['1','2','3','Error'],ans:2,exp:'Negative indexing in Python: -1 refers to last element = 3'},
        {q:'What is a deadlock?',opts:['Process running too fast','Two processes waiting for each other indefinitely','Memory overflow','CPU overload'],ans:1,exp:'Deadlock = circular wait where processes block each other permanently'},
        {q:'Which HTTP status means "Unauthorized"?',opts:['400','401','403','404'],ans:1,exp:'401 = Unauthorized (authentication required)'},
        {q:'What is the purpose of a load balancer?',opts:['Store data','Distribute traffic across servers','Encrypt data','Monitor logs'],ans:1,exp:'Load balancer distributes incoming requests across multiple servers'},
        {q:'What is eventual consistency?',opts:['Data is always consistent','System will become consistent over time','Data is never consistent','Immediate consistency'],ans:1,exp:'Eventual consistency: system guarantees data will converge to consistent state eventually'},
        {q:'What is a race condition?',opts:['Fast algorithm','Bug where outcome depends on timing of concurrent operations','Memory leak','Stack overflow'],ans:1,exp:'Race condition occurs when multiple threads access shared data concurrently with unexpected results'},
        {q:'What is the CAP theorem?',opts:['A sorting algorithm','Distributed system can only guarantee 2 of: Consistency, Availability, Partition tolerance','A design pattern','A security protocol'],ans:1,exp:'CAP theorem: distributed systems cannot simultaneously guarantee all three properties'},
        {q:'What is a webhook?',opts:['A database hook','HTTP callback triggered by an event','A CSS hook','A testing hook'],ans:1,exp:'Webhook = HTTP POST request sent automatically when a specific event occurs'},
        {q:'What is the difference between SQL and NoSQL?',opts:['No difference','SQL is relational/structured; NoSQL is non-relational/flexible schema','NoSQL is relational','SQL has no schema'],ans:1,exp:'SQL = structured relational; NoSQL = flexible schema, various data models'},
        {q:'What is containerization?',opts:['Storing data in containers','Packaging app with its dependencies for consistent deployment','A design pattern','A testing method'],ans:1,exp:'Containerization packages application and dependencies into isolated containers (e.g., Docker)'}
      ]
    }
  ]
};

QB['generic_da'] = {
  papers: [
    {
      title:'Data Analyst - SQL & Databases',
      year:'2023', duration:35, topic:'SQL',
      questions:[
        {q:'Which SQL function returns the number of rows?',opts:['SUM()','COUNT()','AVG()','MAX()'],ans:1,exp:'COUNT() returns the number of rows matching a condition'},
        {q:'What does GROUP BY do?',opts:['Sorts results','Groups rows with same values','Filters rows','Joins tables'],ans:1,exp:'GROUP BY groups rows sharing a property so aggregate functions can be applied'},
        {q:'What is a subquery?',opts:['A stored procedure','A query nested inside another query','A view','An index'],ans:1,exp:'Subquery = a query within another SQL query'},
        {q:'What does COALESCE() do?',opts:['Counts nulls','Returns first non-NULL value','Converts data type','Rounds numbers'],ans:1,exp:'COALESCE returns the first non-NULL value from a list of arguments'},
        {q:'What is a window function?',opts:['A function for UI','Performs calculation across related rows without collapsing them','A stored procedure','An aggregate function'],ans:1,exp:'Window functions (ROW_NUMBER, RANK, LAG) operate over a window of rows'},
        {q:'What does INNER JOIN return?',opts:['All rows from left table','All rows from right table','Only matching rows from both tables','All rows from both tables'],ans:2,exp:'INNER JOIN returns only rows where there is a match in both tables'},
        {q:'What is the difference between RANK() and DENSE_RANK()?',opts:['No difference','RANK() skips numbers after ties; DENSE_RANK() does not','DENSE_RANK() skips numbers','RANK() is faster'],ans:1,exp:'RANK() leaves gaps after ties; DENSE_RANK() assigns consecutive ranks'},
        {q:'What does PIVOT do in SQL?',opts:['Sorts data','Rotates rows into columns','Deletes rows','Joins tables'],ans:1,exp:'PIVOT transforms row values into column headers'},
        {q:'What is a CTE (Common Table Expression)?',opts:['A stored procedure','A temporary named result set defined with WITH clause','A view','An index'],ans:1,exp:'CTE is a temporary result set you can reference within a SELECT, INSERT, UPDATE or DELETE'},
        {q:'What does the HAVING clause do?',opts:['Filters rows before grouping','Filters groups after GROUP BY','Sorts results','Joins tables'],ans:1,exp:'HAVING filters the result of GROUP BY aggregations'}
      ]
    },
    {
      title:'Data Analyst - Statistics & Probability',
      year:'2023', duration:35, topic:'Statistics',
      questions:[
        {q:'What is the mean of: 2, 4, 6, 8, 10?',opts:['5','6','7','8'],ans:1,exp:'Mean = (2+4+6+8+10)/5 = 30/5 = 6'},
        {q:'What is the median of: 3, 1, 4, 1, 5, 9, 2?',opts:['3','4','5','1'],ans:0,exp:'Sorted: 1,1,2,3,4,5,9 Ã¢â€ â€™ median = 3 (middle value)'},
        {q:'What is standard deviation?',opts:['Average of data','Measure of data spread around mean','Maximum value','Minimum value'],ans:1,exp:'Standard deviation measures how spread out values are from the mean'},
        {q:'What is a normal distribution?',opts:['Skewed distribution','Bell-shaped symmetric distribution','Uniform distribution','Bimodal distribution'],ans:1,exp:'Normal distribution is bell-shaped and symmetric around the mean'},
        {q:'What is the probability of getting heads twice in 2 coin flips?',opts:['0.25','0.5','0.75','1'],ans:0,exp:'P(HH) = 0.5 Ãƒâ€” 0.5 = 0.25'},
        {q:'What is correlation?',opts:['Causation','Statistical relationship between two variables','Average of two variables','Difference between variables'],ans:1,exp:'Correlation measures the strength and direction of relationship between two variables'},
        {q:'What is a p-value?',opts:['Probability of data given null hypothesis is true','Average value','Standard deviation','Correlation coefficient'],ans:0,exp:'p-value = probability of observing results at least as extreme if null hypothesis is true'},
        {q:'What is an outlier?',opts:['Average value','Data point significantly different from others','Median value','Mode value'],ans:1,exp:'Outlier = data point that lies far from other observations'},
        {q:'What is variance?',opts:['Square root of standard deviation','Average squared deviation from mean','Mean of data','Range of data'],ans:1,exp:'Variance = average of squared differences from the mean'},
        {q:'What is a box plot used for?',opts:['Show trends over time','Show distribution, median, quartiles and outliers','Show correlation','Show frequency'],ans:1,exp:'Box plot displays median, quartiles (Q1, Q3) and outliers'}
      ]
    },
    {
      title:'Data Analyst - Python & Pandas',
      year:'2022', duration:40, topic:'Python/Pandas',
      questions:[
        {q:'What does df.head() do in Pandas?',opts:['Returns last 5 rows','Returns first 5 rows','Returns column names','Returns data types'],ans:1,exp:'df.head() returns the first 5 rows of a DataFrame by default'},
        {q:'How do you select a column "age" from DataFrame df?',opts:["df['age']",'df.age()','df[age]','df.select(age)'],ans:0,exp:"df['age'] or df.age selects the 'age' column"},
        {q:'What does df.dropna() do?',opts:['Drops all rows','Drops rows with missing values','Fills missing values','Counts missing values'],ans:1,exp:'dropna() removes rows (or columns) containing NaN values'},
        {q:'What is the output of: len(df)?',opts:['Number of columns','Number of rows','Shape of DataFrame','Data types'],ans:1,exp:'len(df) returns the number of rows in the DataFrame'},
        {q:'What does df.groupby("city").mean() do?',opts:['Groups by city and counts','Groups by city and calculates mean of numeric columns','Sorts by city','Filters by city'],ans:1,exp:'groupby().mean() groups data by city and computes mean for each group'},
        {q:'What is a lambda function in Python?',opts:['A class','An anonymous single-expression function','A loop','A module'],ans:1,exp:'Lambda = anonymous function defined with lambda keyword: lambda x: x*2'},
        {q:'What does df.merge() do?',opts:['Splits DataFrame','Combines two DataFrames based on common column','Sorts DataFrame','Filters DataFrame'],ans:1,exp:'merge() joins two DataFrames similar to SQL JOIN'},
        {q:'What is list comprehension in Python?',opts:['A loop','Concise way to create lists: [expr for item in iterable]','A class','A module'],ans:1,exp:'List comprehension: [x*2 for x in range(5)] creates [0,2,4,6,8]'},
        {q:'What does df.pivot_table() do?',opts:['Deletes rows','Creates a spreadsheet-style pivot table','Sorts data','Merges DataFrames'],ans:1,exp:'pivot_table() creates a multi-dimensional summary table from DataFrame'},
        {q:'What is the difference between loc and iloc?',opts:['No difference','loc uses labels; iloc uses integer positions','iloc uses labels','loc uses positions'],ans:1,exp:'loc = label-based indexing; iloc = integer position-based indexing'}
      ]
    },
    {
      title:'Data Analyst - Data Visualization & BI',
      year:'2022', duration:30, topic:'Visualization',
      questions:[
        {q:'Which chart is best for showing trends over time?',opts:['Bar chart','Pie chart','Line chart','Scatter plot'],ans:2,exp:'Line chart is ideal for showing trends and changes over time'},
        {q:'What is a scatter plot used for?',opts:['Show proportions','Show correlation between two variables','Show trends over time','Show distribution'],ans:1,exp:'Scatter plot shows relationship/correlation between two numeric variables'},
        {q:'What does KPI stand for?',opts:['Key Performance Indicator','Key Process Integration','Knowledge Performance Index','Key Product Initiative'],ans:0,exp:'KPI = Key Performance Indicator, a measurable value showing performance'},
        {q:'What is a heat map?',opts:['A weather map','Color-coded matrix showing data intensity','A bar chart','A line chart'],ans:1,exp:'Heat map uses color intensity to represent data values in a matrix'},
        {q:'What is Tableau used for?',opts:['Database management','Data visualization and BI dashboards','Programming','Testing'],ans:1,exp:'Tableau is a leading data visualization and business intelligence tool'},
        {q:'What is a histogram?',opts:['Shows relationship between variables','Shows frequency distribution of a single variable','Shows trends over time','Shows proportions'],ans:1,exp:'Histogram shows the frequency distribution of a continuous variable'},
        {q:'What is a dashboard in BI?',opts:['A database','Visual display of key metrics and KPIs','A programming tool','A testing framework'],ans:1,exp:'BI dashboard provides at-a-glance view of key business metrics'},
        {q:'What is data granularity?',opts:['Data quality','Level of detail in data','Data volume','Data speed'],ans:1,exp:'Granularity = level of detail: daily data is more granular than monthly'},
        {q:'What is ETL?',opts:['Extract Transform Load','Execute Test Launch','Enterprise Technology Layer','None'],ans:0,exp:'ETL = Extract, Transform, Load Ã¢â‚¬â€ process of moving data to a data warehouse'},
        {q:'What is a funnel chart used for?',opts:['Show trends','Show stages in a process and drop-off rates','Show distribution','Show correlation'],ans:1,exp:'Funnel chart shows stages in a process (e.g., sales pipeline) and conversion rates'}
      ]
    }
  ],
  mocks: [
    {
      title:'DA Mock Test - Set A (SQL Focus)',
      desc:'SQL queries, joins, aggregations and window functions',
      duration:40, level:'Medium',
      questions:[
        {q:'What is the result of COUNT(*) vs COUNT(column)?',opts:['Same result','COUNT(*) counts all rows; COUNT(col) ignores NULLs','COUNT(col) counts all rows','No difference'],ans:1,exp:'COUNT(*) counts all rows; COUNT(column) excludes NULL values'},
        {q:'Which function returns the current date in SQL?',opts:['NOW()','GETDATE()','CURDATE()','All of the above (varies by DB)'],ans:3,exp:'NOW()/GETDATE()/CURDATE() are used in different SQL databases'},
        {q:'What does UNION do?',opts:['Joins tables','Combines result sets removing duplicates','Multiplies tables','Filters rows'],ans:1,exp:'UNION combines results of two SELECT statements, removing duplicates'},
        {q:'What is the difference between UNION and UNION ALL?',opts:['No difference','UNION removes duplicates; UNION ALL keeps all rows','UNION ALL removes duplicates','UNION is faster'],ans:1,exp:'UNION ALL is faster as it does not remove duplicates'},
        {q:'What does ROW_NUMBER() do?',opts:['Counts rows','Assigns unique sequential number to each row in result set','Ranks rows','Sums rows'],ans:1,exp:'ROW_NUMBER() assigns a unique sequential integer to each row'},
        {q:'What is a self join?',opts:['Joining two different tables','Joining a table with itself','Joining three tables','Cross join'],ans:1,exp:'Self join = joining a table to itself using aliases'},
        {q:'What does CASE WHEN do in SQL?',opts:['A loop','Conditional logic in SQL queries','A stored procedure','A trigger'],ans:1,exp:'CASE WHEN provides if-then-else logic within SQL queries'},
        {q:'What is a materialized view?',opts:['A regular view','A view that stores query results physically','A temporary table','An index'],ans:1,exp:'Materialized view stores the query result physically for faster access'},
        {q:'What does EXPLAIN do in SQL?',opts:['Runs the query','Shows query execution plan','Deletes query','Optimizes query'],ans:1,exp:'EXPLAIN shows how the database engine will execute a query'},
        {q:'What is database sharding?',opts:['Backing up database','Splitting database into smaller pieces across servers','Encrypting database','Indexing database'],ans:1,exp:'Sharding horizontally partitions data across multiple database instances'}
      ]
    },
    {
      title:'DA Mock Test - Set B (Statistics + Python)',
      desc:'Statistical concepts and Python data analysis',
      duration:45, level:'Medium',
      questions:[
        {q:'What is the mode of: 1, 2, 2, 3, 4, 4, 4?',opts:['2','3','4','1'],ans:2,exp:'Mode = most frequently occurring value = 4 (appears 3 times)'},
        {q:'What is a confidence interval?',opts:['A single value estimate','Range of values likely to contain the true population parameter','Standard deviation','P-value'],ans:1,exp:'Confidence interval gives a range where the true parameter likely falls'},
        {q:'What is the difference between population and sample?',opts:['No difference','Population = entire group; sample = subset of population','Sample = entire group','Population is smaller'],ans:1,exp:'Population = all members of a group; sample = a subset used for analysis'},
        {q:'What is a Type I error?',opts:['Failing to reject false null hypothesis','Rejecting a true null hypothesis','Accepting false alternative','None'],ans:1,exp:'Type I error = false positive: rejecting a null hypothesis that is actually true'},
        {q:'What does df.describe() return in Pandas?',opts:['Column names','Summary statistics (count, mean, std, min, max, quartiles)','Data types','Missing values'],ans:1,exp:'describe() returns statistical summary of numeric columns'},
        {q:'What is feature engineering?',opts:['Building ML models','Creating new features from existing data to improve model performance','Cleaning data','Visualizing data'],ans:1,exp:'Feature engineering transforms raw data into features that better represent the problem'},
        {q:'What is the IQR (Interquartile Range)?',opts:['Max - Min','Q3 - Q1','Mean - Median','Standard deviation'],ans:1,exp:'IQR = Q3 - Q1, measures the middle 50% spread of data'},
        {q:'What is data normalization?',opts:['Removing duplicates','Scaling data to a standard range (e.g., 0-1)','Sorting data','Grouping data'],ans:1,exp:'Normalization scales features to a common range to prevent bias in models'},
        {q:'What is a correlation coefficient of -1 mean?',opts:['No correlation','Perfect positive correlation','Perfect negative correlation','Weak correlation'],ans:2,exp:'Correlation of -1 = perfect negative linear relationship'},
        {q:'What is the purpose of cross-validation?',opts:['Clean data','Assess model performance on unseen data','Visualize data','Feature selection'],ans:1,exp:'Cross-validation evaluates model generalization by testing on multiple data splits'}
      ]
    },
    {
      title:'DA Mock Test - Set C (Business Intelligence)',
      desc:'BI tools, dashboards, KPIs and reporting',
      duration:40, level:'Easy',
      questions:[
        {q:'What is a data warehouse?',opts:['A database for transactions','Central repository for integrated data from multiple sources for analysis','A file storage system','A backup system'],ans:1,exp:'Data warehouse stores historical, integrated data optimized for analysis and reporting'},
        {q:'What is OLAP?',opts:['Online Transaction Processing','Online Analytical Processing','Offline Analytical Processing','None'],ans:1,exp:'OLAP = Online Analytical Processing, used for complex analytical queries'},
        {q:'What is a star schema?',opts:['A network topology','Data warehouse schema with central fact table and dimension tables','A graph algorithm','A database index'],ans:1,exp:'Star schema has a central fact table connected to dimension tables'},
        {q:'What is a fact table?',opts:['Stores descriptive data','Stores measurable, quantitative data (metrics/facts)','Stores user data','Stores configuration'],ans:1,exp:'Fact table contains quantitative data (sales, revenue) and foreign keys to dimension tables'},
        {q:'What is data lineage?',opts:['Data quality','Tracking data origin and transformations through its lifecycle','Data volume','Data speed'],ans:1,exp:'Data lineage tracks where data comes from and how it transforms over time'},
        {q:'What is a slowly changing dimension (SCD)?',opts:['A fast-changing table','A dimension that changes slowly over time and needs historical tracking','A fact table','A temporary table'],ans:1,exp:'SCD handles dimension attributes that change slowly (e.g., customer address)'},
        {q:'What is Power BI used for?',opts:['Database management','Business intelligence and data visualization','Programming','Testing'],ans:1,exp:'Power BI is Microsoft\'s BI tool for creating interactive reports and dashboards'},
        {q:'What is a drill-down in BI?',opts:['Deleting data','Navigating from summary to detailed data','Uploading data','Exporting data'],ans:1,exp:'Drill-down = moving from high-level summary to more detailed data'},
        {q:'What is data quality?',opts:['Data volume','Accuracy, completeness, consistency and reliability of data','Data speed','Data format'],ans:1,exp:'Data quality encompasses accuracy, completeness, consistency, timeliness and reliability'},
        {q:'What is an ad-hoc report?',opts:['A scheduled report','A one-time report created for a specific question','A dashboard','A KPI'],ans:1,exp:'Ad-hoc report is created on demand to answer a specific business question'}
      ]
    },
    {
      title:'DA Mock Test - Set D (Machine Learning Basics)',
      desc:'Intro to ML concepts relevant for data analyst roles',
      duration:45, level:'Hard',
      questions:[
        {q:'What is supervised learning?',opts:['Learning without labels','Learning with labeled training data','Reinforcement learning','Clustering'],ans:1,exp:'Supervised learning trains on labeled data to predict outcomes'},
        {q:'What is overfitting?',opts:['Model performs poorly on training data','Model performs well on training but poorly on new data','Model is too simple','Model has no parameters'],ans:1,exp:'Overfitting = model memorizes training data but fails to generalize'},
        {q:'What is a confusion matrix?',opts:['A matrix for data transformation','Table showing TP, TN, FP, FN for classification model','A correlation matrix','A covariance matrix'],ans:1,exp:'Confusion matrix shows true/false positives and negatives for classification'},
        {q:'What is the purpose of train/test split?',opts:['Speed up training','Evaluate model on unseen data to check generalization','Reduce data size','Normalize data'],ans:1,exp:'Train/test split ensures model is evaluated on data it has not seen during training'},
        {q:'What is k-means clustering?',opts:['Supervised classification','Unsupervised algorithm that groups data into k clusters','Regression algorithm','Decision tree'],ans:1,exp:'K-means partitions data into k clusters based on feature similarity'},
        {q:'What is precision in classification?',opts:['TP/(TP+FN)','TP/(TP+FP)','TN/(TN+FP)','Accuracy'],ans:1,exp:'Precision = TP/(TP+FP) Ã¢â‚¬â€ of all predicted positives, how many are actually positive'},
        {q:'What is recall?',opts:['TP/(TP+FP)','TP/(TP+FN)','TN/(TN+FN)','Accuracy'],ans:1,exp:'Recall = TP/(TP+FN) Ã¢â‚¬â€ of all actual positives, how many did we correctly identify'},
        {q:'What is linear regression used for?',opts:['Classification','Predicting a continuous numeric value','Clustering','Dimensionality reduction'],ans:1,exp:'Linear regression predicts a continuous output variable based on input features'},
        {q:'What is feature scaling?',opts:['Adding new features','Normalizing feature values to similar ranges','Removing features','Encoding features'],ans:1,exp:'Feature scaling ensures features are on similar scales to prevent bias in distance-based algorithms'},
        {q:'What is the purpose of regularization?',opts:['Speed up training','Prevent overfitting by penalizing large coefficients','Increase model complexity','Normalize data'],ans:1,exp:'Regularization (L1/L2) adds penalty to loss function to reduce overfitting'}
      ]
    },
    {
      title:'DA Mock Test - Set E (Full Simulation)',
      desc:'Complete data analyst simulation: SQL + stats + Python + BI',
      duration:60, level:'Hard',
      questions:[
        {q:'What is the difference between a data analyst and data scientist?',opts:['No difference','Analyst focuses on existing data insights; scientist builds predictive models','Scientist only does SQL','Analyst builds ML models'],ans:1,exp:'Data analyst interprets existing data; data scientist builds predictive/ML models'},
        {q:'What is A/B testing?',opts:['A sorting algorithm','Comparing two versions to determine which performs better','A database technique','A visualization method'],ans:1,exp:'A/B testing compares two variants to determine which produces better outcomes'},
        {q:'What is data wrangling?',opts:['Data visualization','Cleaning and transforming raw data into usable format','Data storage','Data encryption'],ans:1,exp:'Data wrangling = cleaning, structuring and enriching raw data for analysis'},
        {q:'What is the purpose of an ERD?',opts:['Show data flow','Visualize database structure and relationships between entities','Show network topology','Show code structure'],ans:1,exp:'ERD = Entity Relationship Diagram, shows database tables and their relationships'},
        {q:'What is a time series?',opts:['Random data','Data points indexed in time order','Categorical data','Spatial data'],ans:1,exp:'Time series = sequence of data points collected at successive points in time'},
        {q:'What is data imputation?',opts:['Deleting missing data','Filling in missing values with estimated values','Encrypting data','Compressing data'],ans:1,exp:'Imputation replaces missing values with substituted values (mean, median, mode, etc.)'},
        {q:'What is the difference between structured and unstructured data?',opts:['No difference','Structured = organized in tables; unstructured = no predefined format (text, images)','Unstructured is in tables','Structured has no format'],ans:1,exp:'Structured data fits in relational tables; unstructured data has no predefined model'},
        {q:'What is data governance?',opts:['Data storage','Framework for managing data availability, usability, integrity and security','Data visualization','Data analysis'],ans:1,exp:'Data governance ensures data is managed properly across the organization'},
        {q:'What is the purpose of data profiling?',opts:['Visualize data','Examine and understand data quality, structure and content','Store data','Encrypt data'],ans:1,exp:'Data profiling analyzes data to understand its quality, completeness and structure'},
        {q:'What is a data lake?',opts:['A database','Storage repository holding vast amounts of raw data in native format','A data warehouse','A BI tool'],ans:1,exp:'Data lake stores raw data in any format until needed, unlike data warehouse which stores processed data'}
      ]
    }
  ]
};

QB['generic_devops'] = {
  papers: [
    {title:'DevOps - CI/CD & Pipelines',year:'2023',duration:35,topic:'CI/CD',questions:[
      {q:'What does CI/CD stand for?',opts:['Continuous Integration/Continuous Delivery','Code Integration/Code Deployment','Continuous Inspection/Continuous Deployment','None'],ans:0,exp:'CI/CD = Continuous Integration and Continuous Delivery/Deployment'},
      {q:'What is Jenkins used for?',opts:['Container management','CI/CD automation server','Cloud storage','Database management'],ans:1,exp:'Jenkins is an open-source automation server for CI/CD pipelines'},
      {q:'What is a pipeline in DevOps?',opts:['A network pipe','Automated sequence of steps to build, test and deploy code','A database connection','A server rack'],ans:1,exp:'Pipeline automates the software delivery process from code commit to deployment'},
      {q:'What is the purpose of a build artifact?',opts:['Source code','Compiled/packaged output of a build process','Test results','Log files'],ans:1,exp:'Build artifact is the output (JAR, WAR, Docker image) produced by the build process'},
      {q:'What is blue-green deployment?',opts:['A color scheme','Running two identical environments to enable zero-downtime deployments','A testing method','A monitoring tool'],ans:1,exp:'Blue-green: two identical environments; switch traffic from blue to green for zero-downtime deployment'},
      {q:'What is a canary release?',opts:['A bird-themed deployment','Gradually rolling out changes to a small subset of users first','A full deployment','A rollback strategy'],ans:1,exp:'Canary release deploys to a small percentage of users first to detect issues before full rollout'},
      {q:'What is GitOps?',opts:['A Git plugin','Using Git as single source of truth for infrastructure and deployments','A CI tool','A monitoring tool'],ans:1,exp:'GitOps uses Git repositories as the source of truth for declarative infrastructure and deployments'},
      {q:'What is a rollback?',opts:['Deploying new version','Reverting to a previous stable version','Testing deployment','Monitoring deployment'],ans:1,exp:'Rollback reverts a deployment to a previous working version when issues are detected'},
      {q:'What is infrastructure as code (IaC)?',opts:['Writing code for apps','Managing infrastructure through code/configuration files','A programming language','A testing framework'],ans:1,exp:'IaC manages and provisions infrastructure using code (Terraform, CloudFormation)'},
      {q:'What is a deployment environment?',opts:['A programming language','A server or set of servers where application runs (dev, staging, prod)','A database','A monitoring tool'],ans:1,exp:'Deployment environments: development, testing, staging, production'}
    ]},
    {title:'DevOps - Docker & Containers',year:'2023',duration:35,topic:'Docker',questions:[
      {q:'What is Docker?',opts:['A virtual machine','A containerization platform','A CI/CD tool','A monitoring tool'],ans:1,exp:'Docker packages applications and dependencies into portable containers'},
      {q:'What is a Docker image?',opts:['A running container','A read-only template used to create containers','A Dockerfile','A registry'],ans:1,exp:'Docker image is a read-only template containing app code, runtime and dependencies'},
      {q:'What is a Dockerfile?',opts:['A running container','A text file with instructions to build a Docker image','A Docker registry','A Docker network'],ans:1,exp:'Dockerfile contains instructions (FROM, RUN, COPY, CMD) to build a Docker image'},
      {q:'What does docker-compose do?',opts:['Builds single container','Defines and runs multi-container Docker applications','Monitors containers','Pushes images to registry'],ans:1,exp:'docker-compose defines and manages multi-container applications using a YAML file'},
      {q:'What is a container registry?',opts:['A container runtime','A repository for storing and distributing Docker images','A monitoring tool','A CI/CD tool'],ans:1,exp:'Container registry (Docker Hub, ECR) stores and distributes container images'},
      {q:'What is the difference between a container and a VM?',opts:['No difference','Containers share OS kernel and are lighter; VMs have full OS','VMs are lighter','Containers have full OS'],ans:1,exp:'Containers share host OS kernel; VMs include full OS, making containers faster and lighter'},
      {q:'What is Docker Swarm?',opts:['A Docker plugin','Native Docker clustering and orchestration tool','A monitoring tool','A CI/CD tool'],ans:1,exp:'Docker Swarm is Docker\'s native container orchestration solution'},
      {q:'What does the CMD instruction do in Dockerfile?',opts:['Copies files','Specifies default command to run when container starts','Sets environment variables','Exposes ports'],ans:1,exp:'CMD specifies the default command executed when a container starts'},
      {q:'What is a Docker volume?',opts:['Container memory','Persistent storage that exists outside container lifecycle','A network','A port mapping'],ans:1,exp:'Docker volumes provide persistent storage that survives container restarts/removal'},
      {q:'What is the purpose of .dockerignore?',opts:['Ignore Docker commands','Exclude files from Docker build context','Stop containers','Remove images'],ans:1,exp:'.dockerignore excludes files from being sent to Docker daemon during build'}
    ]},
    {title:'DevOps - Kubernetes & Orchestration',year:'2022',duration:40,topic:'Kubernetes',questions:[
      {q:'What is Kubernetes?',opts:['A container runtime','Container orchestration platform for automating deployment, scaling and management','A CI/CD tool','A monitoring tool'],ans:1,exp:'Kubernetes (K8s) automates deployment, scaling and management of containerized applications'},
      {q:'What is a Pod in Kubernetes?',opts:['A node','Smallest deployable unit containing one or more containers','A service','A namespace'],ans:1,exp:'Pod is the smallest deployable unit in Kubernetes, wrapping one or more containers'},
      {q:'What is a Kubernetes Service?',opts:['A Pod','Stable network endpoint to expose Pods','A Deployment','A ConfigMap'],ans:1,exp:'Service provides stable IP/DNS to access a set of Pods, abstracting Pod IP changes'},
      {q:'What is a Deployment in Kubernetes?',opts:['A Pod','Declarative way to manage Pod replicas and updates','A Service','A Namespace'],ans:1,exp:'Deployment manages desired state of Pod replicas and handles rolling updates'},
      {q:'What is kubectl?',opts:['A container runtime','Command-line tool to interact with Kubernetes cluster','A monitoring tool','A CI/CD tool'],ans:1,exp:'kubectl is the CLI tool for running commands against Kubernetes clusters'},
      {q:'What is a ConfigMap?',opts:['A Pod configuration','Stores non-sensitive configuration data as key-value pairs','A Secret','A Volume'],ans:1,exp:'ConfigMap stores configuration data separately from container images'},
      {q:'What is a Kubernetes Secret?',opts:['A ConfigMap','Stores sensitive data like passwords and tokens in encoded form','A Pod','A Service'],ans:1,exp:'Secret stores sensitive information (passwords, tokens) in base64-encoded form'},
      {q:'What is horizontal pod autoscaling?',opts:['Increasing pod resources','Automatically scaling number of pod replicas based on metrics','Vertical scaling','Manual scaling'],ans:1,exp:'HPA automatically adjusts the number of pod replicas based on CPU/memory metrics'},
      {q:'What is a Namespace in Kubernetes?',opts:['A Pod group','Virtual cluster within a cluster for resource isolation','A network','A storage class'],ans:1,exp:'Namespace provides a mechanism for isolating groups of resources within a cluster'},
      {q:'What is a DaemonSet?',opts:['A Deployment','Ensures a copy of a Pod runs on every (or selected) node','A Service','A Job'],ans:1,exp:'DaemonSet ensures that all (or some) nodes run a copy of a Pod (e.g., log collectors)'}
    ]},
    {title:'DevOps - Monitoring & Linux',year:'2022',duration:35,topic:'Monitoring/Linux',questions:[
      {q:'What is Prometheus used for?',opts:['Container management','Monitoring and alerting toolkit','CI/CD','Version control'],ans:1,exp:'Prometheus is an open-source monitoring and alerting system'},
      {q:'What is Grafana?',opts:['A database','Visualization and analytics platform for monitoring data','A CI/CD tool','A container runtime'],ans:1,exp:'Grafana creates dashboards and visualizations from monitoring data sources like Prometheus'},
      {q:'What does the command "ps aux" do in Linux?',opts:['List files','Show all running processes','Check disk space','Show network connections'],ans:1,exp:'ps aux shows all running processes with detailed information'},
      {q:'What is the purpose of cron jobs?',opts:['Monitor servers','Schedule tasks to run automatically at specified times','Deploy applications','Manage containers'],ans:1,exp:'Cron jobs schedule recurring tasks (backups, scripts) at specified intervals'},
      {q:'What does "chmod 755" do?',opts:['Delete file','Set file permissions: owner=rwx, group=rx, others=rx','Copy file','Move file'],ans:1,exp:'chmod 755: owner gets read/write/execute; group and others get read/execute'},
      {q:'What is ELK stack?',opts:['A programming language','Elasticsearch, Logstash, Kibana Ã¢â‚¬â€ log management and analysis','A container tool','A CI/CD tool'],ans:1,exp:'ELK = Elasticsearch (search), Logstash (collect/transform), Kibana (visualize) for log analysis'},
      {q:'What is a health check in DevOps?',opts:['HR check','Automated test to verify service is running correctly','Security scan','Performance test'],ans:1,exp:'Health check periodically tests if a service is alive and responding correctly'},
      {q:'What is mean time to recovery (MTTR)?',opts:['Time to deploy','Average time to restore service after a failure','Time to test','Time to build'],ans:1,exp:'MTTR measures average time to recover from a system failure'},
      {q:'What is log aggregation?',opts:['Deleting logs','Collecting logs from multiple sources into a central location','Encrypting logs','Compressing logs'],ans:1,exp:'Log aggregation collects and centralizes logs from distributed systems for analysis'},
      {q:'What is an SLA in DevOps context?',opts:['A deployment tool','Service Level Agreement defining uptime and performance commitments','A monitoring tool','A CI/CD pipeline'],ans:1,exp:'SLA defines the expected service levels (uptime %, response time) between provider and customer'}
    ]}
  ],
  mocks: [
    {title:'DevOps Mock - Set A (CI/CD + Git)',desc:'CI/CD pipelines, Git workflows and automation',duration:40,level:'Medium',questions:[
      {q:'What is a Git branch?',opts:['A commit','A lightweight pointer to a specific commit for parallel development','A merge','A tag'],ans:1,exp:'Branch is a pointer to a commit, enabling parallel development without affecting main code'},
      {q:'What is git rebase?',opts:['Merge branches','Reapply commits on top of another branch for cleaner history','Delete branch','Create branch'],ans:1,exp:'Rebase moves or combines commits to a new base commit, creating linear history'},
      {q:'What is a pull request?',opts:['Pulling code from remote','Request to merge code changes into a branch for review','Pushing code','Cloning repository'],ans:1,exp:'Pull request is a request to merge changes, enabling code review before merging'},
      {q:'What is the purpose of unit tests in CI?',opts:['Deploy code','Automatically verify individual code units work correctly on every commit','Monitor servers','Build Docker images'],ans:1,exp:'Unit tests in CI catch bugs early by testing individual functions/methods on every commit'},
      {q:'What is a webhook in CI/CD?',opts:['A database hook','HTTP callback that triggers CI pipeline when code is pushed','A CSS hook','A testing hook'],ans:1,exp:'Webhook triggers CI/CD pipeline automatically when events occur (e.g., git push)'},
      {q:'What is artifact versioning?',opts:['Deleting old artifacts','Tagging build outputs with version numbers for traceability','Building artifacts','Testing artifacts'],ans:1,exp:'Artifact versioning tags build outputs (v1.2.3) for tracking and rollback'},
      {q:'What is a staging environment?',opts:['Development environment','Pre-production environment that mirrors production for final testing','Production environment','Testing environment'],ans:1,exp:'Staging is a production-like environment for final validation before release'},
      {q:'What is feature flagging?',opts:['Git branching','Enabling/disabling features at runtime without deploying new code','A testing method','A monitoring tool'],ans:1,exp:'Feature flags control feature availability at runtime, enabling gradual rollouts'},
      {q:'What is shift-left testing?',opts:['Testing at end of development','Moving testing earlier in the development lifecycle','Testing in production','Manual testing'],ans:1,exp:'Shift-left = test early and often in development cycle to catch bugs sooner'},
      {q:'What is a release pipeline?',opts:['A network pipe','Automated workflow that takes code from commit to production','A database pipeline','A monitoring pipeline'],ans:1,exp:'Release pipeline automates the steps from code commit through testing to production deployment'}
    ]},
    {title:'DevOps Mock - Set B (Docker + K8s)',desc:'Containerization and orchestration deep dive',duration:45,level:'Medium',questions:[
      {q:'What is the difference between ENTRYPOINT and CMD in Dockerfile?',opts:['No difference','ENTRYPOINT sets main command; CMD provides default arguments','CMD sets main command','ENTRYPOINT provides arguments'],ans:1,exp:'ENTRYPOINT defines the executable; CMD provides default arguments that can be overridden'},
      {q:'What is a Kubernetes Ingress?',opts:['A Pod','Manages external HTTP/HTTPS access to services in a cluster','A Service','A Deployment'],ans:1,exp:'Ingress manages external access to services, providing routing, SSL termination and load balancing'},
      {q:'What is a StatefulSet in Kubernetes?',opts:['A Deployment','Manages stateful applications with stable network identity and persistent storage','A DaemonSet','A Job'],ans:1,exp:'StatefulSet manages stateful apps (databases) with stable pod names and persistent volumes'},
      {q:'What is a Persistent Volume (PV)?',opts:['A Pod volume','Cluster-level storage resource provisioned by admin','A ConfigMap','A Secret'],ans:1,exp:'PV is a piece of storage in the cluster provisioned by an administrator or dynamically'},
      {q:'What is a Kubernetes Operator?',opts:['A kubectl command','Custom controller that extends Kubernetes to manage complex applications','A Pod','A Service'],ans:1,exp:'Operator extends Kubernetes API to manage complex stateful applications automatically'},
      {q:'What is resource limits in Kubernetes?',opts:['Network limits','Maximum CPU/memory a container can use','Storage limits','Pod count limits'],ans:1,exp:'Resource limits define maximum CPU and memory a container can consume'},
      {q:'What is a liveness probe?',opts:['A health check for humans','Kubernetes check to determine if container is running; restarts if fails','A readiness probe','A startup probe'],ans:1,exp:'Liveness probe checks if container is alive; Kubernetes restarts it if probe fails'},
      {q:'What is Helm in Kubernetes?',opts:['A monitoring tool','Package manager for Kubernetes applications','A CI/CD tool','A container runtime'],ans:1,exp:'Helm is the package manager for Kubernetes, using charts to define, install and upgrade applications'},
      {q:'What is a sidecar container?',opts:['Main application container','Helper container running alongside main container in same Pod','A standalone container','A base image'],ans:1,exp:'Sidecar runs alongside main container in same Pod, providing supporting functionality (logging, proxy)'},
      {q:'What is container image layering?',opts:['A security feature','Docker images are built in layers; each instruction adds a layer','A networking feature','A storage feature'],ans:1,exp:'Docker images use layered filesystem; each Dockerfile instruction creates a new layer'}
    ]},
{title:'DevOps Mock â€“ Set C (Cloud + IaC)',desc:'Cloud platforms, Terraform and infrastructure automation',duration:45,level:'Hard',questions:[
      {q:'What is Terraform?',opts:['A monitoring tool','Infrastructure as Code tool for provisioning cloud resources','A CI/CD tool','A container runtime'],ans:1,exp:'Terraform is an IaC tool that provisions and manages cloud infrastructure using declarative config'},
      {q:'What is an Ansible playbook?',opts:['A game','YAML file defining automation tasks for configuration management','A Dockerfile','A Kubernetes manifest'],ans:1,exp:'Ansible playbook is a YAML file containing a series of tasks for configuration management'},
      {q:'What is the difference between Terraform plan and apply?',opts:['No difference','plan shows what will change; apply executes the changes','apply shows changes','plan executes changes'],ans:1,exp:'terraform plan previews changes; terraform apply executes them'},
      {q:'What is a cloud region?',opts:['A data center','Geographic area containing multiple availability zones','A server rack','A network zone'],ans:1,exp:'Cloud region is a geographic area (us-east-1) containing multiple isolated availability zones'},
      {q:'What is auto-scaling?',opts:['Manual scaling','Automatically adjusting compute resources based on demand','Horizontal scaling only','Vertical scaling only'],ans:1,exp:'Auto-scaling automatically adds or removes instances based on defined metrics (CPU, requests)'},
      {q:'What is a VPC?',opts:['A virtual PC','Virtual Private Cloud â€” isolated network environment in the cloud','A VPN','A CDN'],ans:1,exp:'VPC = Virtual Private Cloud, an isolated virtual network in the cloud provider\'s infrastructure'},
      {q:'What is a security group in cloud?',opts:['A team','Virtual firewall controlling inbound/outbound traffic to instances','A VPC','A subnet'],ans:1,exp:'Security group acts as a virtual firewall for cloud instances, controlling traffic rules'},
      {q:'What is serverless computing?',opts:['No servers exist','Cloud provider manages servers; you only write and deploy functions','A container approach','A VM approach'],ans:1,exp:'Serverless = cloud provider manages infrastructure; developers deploy functions (AWS Lambda)'},
      {q:'What is a cloud-native application?',opts:['An app running on-premise','App designed specifically for cloud environments using microservices, containers and CI/CD','A legacy app','A desktop app'],ans:1,exp:'Cloud-native apps are built for cloud: microservices, containers, dynamic scaling, CI/CD'},
      {q:'What is disaster recovery (DR)?',opts:['Preventing disasters','Strategy and processes to restore systems after a catastrophic failure','Monitoring systems','Backing up data'],ans:1,exp:'DR is a set of policies and procedures to recover IT infrastructure after a disaster'}
    ]},
    {title:'DevOps Mock â€“ Set D (Monitoring + Security)',desc:'Observability, security and SRE practices',duration:45,level:'Hard',questions:[
      {q:'What is observability?',opts:['Monitoring only','Ability to understand internal system state from external outputs (logs, metrics, traces)','Logging only','Alerting only'],ans:1,exp:'Observability = logs + metrics + traces to understand system behavior'},
      {q:'What are the three pillars of observability?',opts:['CPU, Memory, Disk','Logs, Metrics, Traces','Build, Test, Deploy','Plan, Do, Check'],ans:1,exp:'Three pillars: Logs (events), Metrics (measurements), Traces (request flow)'},
      {q:'What is DevSecOps?',opts:['DevOps without security','Integrating security practices into DevOps pipeline from the start','A security tool','A monitoring tool'],ans:1,exp:'DevSecOps integrates security into every phase of the DevOps pipeline'},
      {q:'What is a CVE?',opts:['A CI/CD tool','Common Vulnerabilities and Exposures â€” publicly known security vulnerabilities','A monitoring metric','A deployment strategy'],ans:1,exp:'CVE = Common Vulnerabilities and Exposures, a list of publicly disclosed security flaws'},
      {q:'What is SAST?',opts:['A deployment tool','Static Application Security Testing â€” analyzing source code for vulnerabilities','A monitoring tool','A CI/CD tool'],ans:1,exp:'SAST analyzes source code without executing it to find security vulnerabilities'},
      {q:'What is an SRE?',opts:['A developer role','Site Reliability Engineer â€” applies software engineering to operations problems','A security role','A testing role'],ans:1,exp:'SRE applies software engineering principles to infrastructure and operations'},
      {q:'What is error budget in SRE?',opts:['Budget for fixing bugs','Allowed amount of downtime/errors before SLA is breached','Development budget','Testing budget'],ans:1,exp:'Error budget = 100% - SLO target; the acceptable amount of unreliability'},
      {q:'What is a post-mortem?',opts:['A death report','Blameless analysis of an incident to understand causes and prevent recurrence','A deployment report','A monitoring report'],ans:1,exp:'Post-mortem is a blameless review of an incident to identify root causes and improvements'},
      {q:'What is secrets management?',opts:['Managing passwords manually','Securely storing, accessing and rotating sensitive credentials','Encrypting databases','Managing user accounts'],ans:1,exp:'Secrets management (HashiCorp Vault, AWS Secrets Manager) securely handles credentials and keys'},
      {q:'What is network segmentation?',opts:['Splitting network cables','Dividing network into smaller zones to limit blast radius of security incidents','A routing protocol','A load balancing technique'],ans:1,exp:'Network segmentation isolates network zones to contain security breaches'}
    ]},
    {title:'DevOps Mock â€“ Set E (Full Simulation)',desc:'Complete DevOps simulation covering all domains',duration:60,level:'Hard',questions:[
      {q:'What is the 12-factor app methodology?',opts:['A testing framework','Best practices for building scalable, maintainable cloud-native applications','A CI/CD tool','A monitoring framework'],ans:1,exp:'12-factor app defines best practices for modern cloud-native app development'},
      {q:'What is immutable infrastructure?',opts:['Infrastructure that never changes','Servers are never modified after deployment; replaced with new ones instead','Mutable infrastructure','Legacy infrastructure'],ans:1,exp:'Immutable infrastructure: instead of updating servers, replace them with new ones'},
      {q:'What is a service mesh?',opts:['A network mesh','Infrastructure layer handling service-to-service communication (Istio, Linkerd)','A monitoring tool','A CI/CD tool'],ans:1,exp:'Service mesh manages microservice communication: traffic, security, observability'},
      {q:'What is chaos engineering?',opts:['Writing messy code','Intentionally introducing failures to test system resilience','A testing anti-pattern','A deployment strategy'],ans:1,exp:'Chaos engineering deliberately injects failures to identify weaknesses before they cause outages'},
      {q:'What is a golden signal in SRE?',opts:['A deployment signal','Latency, Traffic, Errors, Saturation â€” key metrics for monitoring services','A security signal','A build signal'],ans:1,exp:'Four golden signals: Latency, Traffic, Errors, Saturation â€” core metrics for service health'},
      {q:'What is trunk-based development?',opts:['Working on long-lived branches','All developers commit to a single main branch frequently','A Git plugin','A CI/CD strategy'],ans:1,exp:'Trunk-based development: developers commit small changes to main branch frequently'},
      {q:'What is a circuit breaker pattern?',opts:['An electrical component','Stops cascading failures by failing fast when a service is unhealthy','A design pattern for UI','A database pattern'],ans:1,exp:'Circuit breaker detects failures and stops requests to unhealthy services to prevent cascading failures'},
      {q:'What is blue-ocean deployment?',opts:['A color scheme','Deploying to a completely new environment while old one stays live','A rollback strategy','A testing method'],ans:0,exp:'Blue-green deployment runs two identical environments; traffic switches from blue to green'},
      {q:'What is a runbook?',opts:['A book about running','Documented procedures for handling operational tasks and incidents','A deployment script','A monitoring dashboard'],ans:1,exp:'Runbook documents step-by-step procedures for routine operations and incident response'},
      {q:'What is mean time between failures (MTBF)?',opts:['Time to deploy','Average time between system failures â€” measures reliability','Time to recover','Time to test'],ans:1,exp:'MTBF = average time between failures; higher MTBF = more reliable system'}
    ]}
  ]
};

QB['generic_qa'] = {
  papers:[
    {title:'QA â€“ Manual Testing Fundamentals',year:'2023',duration:30,topic:'Manual Testing',questions:[
      {q:'What is a test case?',opts:['A bug report','A set of conditions to verify a feature works as expected','A test plan','A test suite'],ans:1,exp:'Test case defines input, execution steps and expected result to verify a specific functionality'},
      {q:'What is regression testing?',opts:['Testing new features','Re-testing after changes to ensure existing functionality still works','Performance testing','Security testing'],ans:1,exp:'Regression testing verifies that new changes have not broken existing functionality'},
      {q:'What is a bug life cycle?',opts:['Bug creation only','Stages a bug goes through from discovery to closure','Bug reporting','Bug fixing'],ans:1,exp:'Bug life cycle: New â†’ Assigned â†’ Open â†’ Fixed â†’ Retest â†’ Closed (or Reopened)'},
      {q:'What is boundary value analysis?',opts:['Testing random values','Testing at the boundaries of valid input ranges','Testing invalid inputs','Performance testing'],ans:1,exp:'BVA tests values at the edges of input ranges where bugs are most likely'},
      {q:'What is equivalence partitioning?',opts:['Dividing code','Dividing input data into partitions where all values behave the same','Boundary testing','Random testing'],ans:1,exp:'EP divides inputs into groups (partitions) where all values should produce same result'},
      {q:'What is a test plan?',opts:['A test case','Document describing scope, approach, resources and schedule for testing','A bug report','A test suite'],ans:1,exp:'Test plan outlines the testing strategy, scope, objectives, resources and timeline'},
      {q:'What is smoke testing?',opts:['Testing for smoke','Quick sanity check to verify basic functionality works before detailed testing','Performance testing','Security testing'],ans:1,exp:'Smoke test = build verification test; checks critical functions work before full testing'},
      {q:'What is exploratory testing?',opts:['Scripted testing','Simultaneous learning, test design and execution without predefined scripts','Automated testing','Performance testing'],ans:1,exp:'Exploratory testing is unscripted; tester explores the application to find unexpected issues'},
      {q:'What is a test suite?',opts:['A single test case','A collection of test cases grouped together','A test plan','A bug report'],ans:1,exp:'Test suite is a collection of test cases that test a specific feature or system'},
      {q:'What is UAT?',opts:['Unit Acceptance Testing','User Acceptance Testing â€” end users verify system meets requirements','Automated testing','Unit testing'],ans:1,exp:'UAT = User Acceptance Testing; end users validate the system before go-live'}
    ]},
    {title:'QA â€“ Automation Testing',year:'2023',duration:40,topic:'Automation',questions:[
      {q:'What is Selenium used for?',opts:['API testing','Web browser automation for testing','Performance testing','Mobile testing'],ans:1,exp:'Selenium automates web browser interactions for functional testing'},
      {q:'What is a Page Object Model (POM)?',opts:['A database model','Design pattern that creates object repository for web elements','A test framework','A CI/CD pattern'],ans:1,exp:'POM creates a class for each web page, separating test logic from page interactions'},
      {q:'What is TestNG?',opts:['A programming language','Java testing framework with annotations for test configuration','A CI/CD tool','A monitoring tool'],ans:1,exp:'TestNG is a testing framework inspired by JUnit with powerful annotations and parallel execution'},
      {q:'What is the difference between findElement and findElements in Selenium?',opts:['No difference','findElement returns first match; findElements returns all matches as list','findElements returns first match','findElement returns list'],ans:1,exp:'findElement returns first matching WebElement; findElements returns List of all matches'},
      {q:'What is an XPath?',opts:['A programming language','XML path expression used to locate elements in HTML/XML','A CSS selector','A JavaScript function'],ans:1,exp:'XPath is a query language for selecting nodes in XML/HTML documents'},
      {q:'What is Appium used for?',opts:['Web testing','Mobile application automation testing (iOS and Android)','API testing','Performance testing'],ans:1,exp:'Appium is an open-source tool for automating mobile app testing on iOS and Android'},
      {q:'What is a test fixture?',opts:['A physical fixture','Fixed state of objects used as baseline for running tests','A test case','A test suite'],ans:1,exp:'Test fixture sets up the initial state (data, environment) needed before tests run'},
      {q:'What is data-driven testing?',opts:['Testing with one data set','Running same test with multiple data sets from external source','Manual testing','Exploratory testing'],ans:1,exp:'Data-driven testing separates test logic from test data, running tests with multiple data sets'},
      {q:'What is Cucumber used for?',opts:['Performance testing','BDD framework using Gherkin syntax (Given/When/Then)','Load testing','Security testing'],ans:1,exp:'Cucumber enables BDD with human-readable Gherkin scenarios (Given/When/Then)'},
      {q:'What is a headless browser?',opts:['A browser without a head','A browser without a graphical UI, used for automated testing','A mobile browser','A slow browser'],ans:1,exp:'Headless browser runs without GUI, enabling faster automated testing in CI environments'}
    ]},
    {title:'QA â€“ API & Performance Testing',year:'2022',duration:35,topic:'API/Performance',questions:[
      {q:'What is Postman used for?',opts:['Web automation','API testing and development tool','Performance testing','Mobile testing'],ans:1,exp:'Postman is a popular tool for testing, documenting and developing APIs'},
      {q:'What is a REST API test?',opts:['Testing a website','Verifying HTTP endpoints return correct responses','Testing a database','Testing a mobile app'],ans:1,exp:'REST API testing verifies endpoints, status codes, response bodies and headers'},
      {q:'What is JMeter used for?',opts:['Unit testing','Load and performance testing','API testing','Mobile testing'],ans:1,exp:'Apache JMeter is used for load testing and measuring performance of web applications'},
      {q:'What is load testing?',opts:['Testing with one user','Testing system behavior under expected load conditions','Security testing','Unit testing'],ans:1,exp:'Load testing verifies system performance under expected concurrent user load'},
      {q:'What is stress testing?',opts:['Testing under normal load','Testing system beyond normal capacity to find breaking point','Security testing','Unit testing'],ans:1,exp:'Stress testing pushes system beyond limits to find failure points and recovery behavior'},
      {q:'What is response time in performance testing?',opts:['Server startup time','Time taken for system to respond to a request','Database query time','Network latency only'],ans:1,exp:'Response time = total time from sending request to receiving complete response'},
      {q:'What is throughput in performance testing?',opts:['Response time','Number of requests processed per unit time','Error rate','CPU usage'],ans:1,exp:'Throughput = number of transactions/requests processed per second'},
      {q:'What is a mock server?',opts:['A real server','Simulated server that returns predefined responses for testing','A load balancer','A proxy server'],ans:1,exp:'Mock server simulates API responses, enabling testing without real backend dependencies'},
      {q:'What is contract testing?',opts:['Legal contract','Verifying that API consumer and provider agree on the API contract','Integration testing','Unit testing'],ans:1,exp:'Contract testing ensures API consumer and provider have compatible expectations'},
      {q:'What is chaos testing?',opts:['Unorganized testing','Intentionally introducing failures to test system resilience','Performance testing','Security testing'],ans:1,exp:'Chaos testing deliberately injects failures to verify system handles them gracefully'}
    ]},
    {title:'QA â€“ Security & Accessibility Testing',year:'2022',duration:30,topic:'Security/Accessibility',questions:[
      {q:'What is SQL injection?',opts:['A database query','Attack inserting malicious SQL into input fields to manipulate database','A testing method','A security tool'],ans:1,exp:'SQL injection inserts malicious SQL code through user inputs to manipulate or access database'},
      {q:'What is XSS (Cross-Site Scripting)?',opts:['A CSS framework','Attack injecting malicious scripts into web pages viewed by other users','A testing method','A security protocol'],ans:1,exp:'XSS injects malicious client-side scripts into web pages to steal data or hijack sessions'},
      {q:'What is OWASP?',opts:['A programming language','Open Web Application Security Project â€” provides web security guidelines','A testing tool','A CI/CD tool'],ans:1,exp:'OWASP provides free security resources including the OWASP Top 10 vulnerabilities list'},
      {q:'What is penetration testing?',opts:['Testing performance','Authorized simulated attack to find security vulnerabilities','Unit testing','Load testing'],ans:1,exp:'Pen testing simulates real attacks to identify and fix security vulnerabilities'},
      {q:'What is WCAG?',opts:['A programming language','Web Content Accessibility Guidelines for making web content accessible','A testing framework','A security standard'],ans:1,exp:'WCAG = Web Content Accessibility Guidelines, standards for accessible web content'},
      {q:'What is a CSRF attack?',opts:['A SQL attack','Cross-Site Request Forgery â€” tricks user into performing unwanted actions','An XSS attack','A brute force attack'],ans:1,exp:'CSRF tricks authenticated users into submitting malicious requests without their knowledge'},
      {q:'What is authentication testing?',opts:['Testing UI','Verifying login, session management and access control work correctly','Performance testing','Load testing'],ans:1,exp:'Authentication testing verifies login mechanisms, session handling and access controls'},
      {q:'What is a screen reader test?',opts:['Testing screen resolution','Testing how assistive technology reads web content for visually impaired users','Performance testing','Security testing'],ans:1,exp:'Screen reader testing verifies web content is accessible to users using assistive technology'},
      {q:'What is fuzz testing?',opts:['Testing with valid data','Sending random/invalid data to find crashes and security vulnerabilities','Performance testing','Unit testing'],ans:1,exp:'Fuzzing sends random, malformed or unexpected inputs to find bugs and security issues'},
      {q:'What is a vulnerability scan?',opts:['A performance test','Automated scan to identify known security vulnerabilities in a system','A unit test','A load test'],ans:1,exp:'Vulnerability scan uses automated tools to identify known security weaknesses'}
    ]}
  ],
  mocks:[
    {title:'QA Mock â€“ Set A (Manual Testing)',desc:'Test planning, test cases and defect management',duration:40,level:'Easy',questions:[
      {q:'What is the difference between verification and validation?',opts:['No difference','Verification = are we building it right; Validation = are we building the right thing','Validation = building it right','Verification = building right thing'],ans:1,exp:'Verification checks process; Validation checks the product meets user needs'},
      {q:'What is a critical bug?',opts:['A minor UI issue','A bug that causes system crash or data loss, blocking core functionality','A cosmetic bug','A performance issue'],ans:1,exp:'Critical bug severely impacts core functionality, often blocking further testing'},
      {q:'What is test coverage?',opts:['Number of test cases','Percentage of code/requirements covered by tests','Test execution time','Bug count'],ans:1,exp:'Test coverage measures how much of the code or requirements are exercised by tests'},
      {q:'What is a test environment?',opts:['Production server','Setup of hardware, software and network configured for testing','Development machine','CI/CD pipeline'],ans:1,exp:'Test environment is a controlled setup that mirrors production for running tests'},
      {q:'What is negative testing?',opts:['Testing valid inputs','Testing system behavior with invalid, unexpected or out-of-range inputs','Performance testing','Security testing'],ans:1,exp:'Negative testing verifies system handles invalid inputs gracefully without crashing'},
      {q:'What is a defect report?',opts:['A test case','Document describing a bug: steps to reproduce, expected vs actual result','A test plan','A test suite'],ans:1,exp:'Defect report documents the bug with reproduction steps, expected and actual behavior'},
      {q:'What is retesting?',opts:['Running all tests again','Testing a specific bug fix to verify it is resolved','Regression testing','Smoke testing'],ans:1,exp:'Retesting specifically verifies that a reported defect has been fixed'},
      {q:'What is a test matrix?',opts:['A math matrix','Table mapping test cases to requirements to ensure coverage','A test plan','A bug report'],ans:1,exp:'Test matrix (traceability matrix) maps requirements to test cases to ensure full coverage'},
      {q:'What is sanity testing?',opts:['Testing for sanity','Quick check to verify a specific functionality after a minor change','Full regression','Performance testing'],ans:1,exp:'Sanity testing is a narrow regression test to verify a specific bug fix or feature works'},
      {q:'What is end-to-end testing?',opts:['Testing one function','Testing complete user workflow from start to finish','Unit testing','API testing'],ans:1,exp:'E2E testing validates entire user journey from UI through backend to database'}
    ]},
    {title:'QA Mock â€“ Set B (Automation)',desc:'Selenium, test frameworks and automation best practices',duration:45,level:'Medium',questions:[
      {q:'What is the test pyramid?',opts:['A testing hierarchy','Model showing more unit tests at base, fewer E2E tests at top','A test plan','A test framework'],ans:1,exp:'Test pyramid: many unit tests (fast/cheap) â†’ fewer integration tests â†’ few E2E tests (slow/expensive)'},
      {q:'What is a flaky test?',opts:['A test that always passes','A test that sometimes passes and sometimes fails without code changes','A slow test','A broken test'],ans:1,exp:'Flaky test produces inconsistent results, making CI unreliable'},
      {q:'What is parallel test execution?',opts:['Running tests one by one','Running multiple tests simultaneously to reduce execution time','Sequential testing','Manual testing'],ans:1,exp:'Parallel execution runs tests concurrently across multiple threads/machines to save time'},
      {q:'What is a test report?',opts:['A bug report','Summary of test execution results: passed, failed, skipped tests','A test plan','A test case'],ans:1,exp:'Test report summarizes test execution results, coverage and defects found'},
      {q:'What is implicit wait in Selenium?',opts:['No wait','Global wait telling WebDriver to wait up to specified time for elements','Explicit wait','Thread sleep'],ans:1,exp:'Implicit wait sets a global timeout for WebDriver to wait for elements to appear'},
      {q:'What is explicit wait in Selenium?',opts:['Global wait','Wait for a specific condition before proceeding','Implicit wait','Thread sleep'],ans:1,exp:'Explicit wait waits for a specific condition (element visible, clickable) before proceeding'},
      {q:'What is a test stub?',opts:['A test case','Simplified implementation replacing a real component for testing','A mock object','A test fixture'],ans:1,exp:'Stub provides canned responses to calls made during testing, replacing real dependencies'},
      {q:'What is the difference between mock and stub?',opts:['No difference','Stub provides canned responses; mock also verifies interactions','Mock provides canned responses','Stub verifies interactions'],ans:1,exp:'Stub returns predefined data; mock additionally verifies that specific calls were made'},
      {q:'What is code coverage?',opts:['Number of tests','Percentage of source code executed during testing','Test execution time','Bug count'],ans:1,exp:'Code coverage measures what percentage of source code is executed by the test suite'},
      {q:'What is continuous testing?',opts:['Manual testing','Automated testing integrated into CI/CD pipeline for immediate feedback','Weekly testing','Monthly testing'],ans:1,exp:'Continuous testing runs automated tests at every stage of the CI/CD pipeline'}
    ]},
    {title:'QA Mock â€“ Set C (API Testing)',desc:'REST API testing, tools and validation techniques',duration:40,level:'Medium',questions:[
      {q:'What HTTP status code means success?',opts:['404','500','200','301'],ans:2,exp:'200 OK = successful HTTP request'},
      {q:'What is a 404 status code?',opts:['Server error','Not Found â€” requested resource does not exist','Unauthorized','Redirect'],ans:1,exp:'404 = Not Found; the requested resource could not be found on the server'},
      {q:'What is JSON schema validation?',opts:['Validating JSON syntax only','Validating JSON structure and data types against a defined schema','Formatting JSON','Compressing JSON'],ans:1,exp:'JSON schema validation verifies that JSON data conforms to a defined structure and types'},
      {q:'What is an API endpoint?',opts:['A server','Specific URL where an API can be accessed','A database','A function'],ans:1,exp:'API endpoint is a specific URL path that accepts requests and returns responses'},
      {q:'What is idempotency in APIs?',opts:['Speed of API','Same request produces same result regardless of how many times it is called','API security','API versioning'],ans:1,exp:'Idempotent operations: calling them multiple times has same effect as calling once (GET, PUT, DELETE)'},
      {q:'What is API versioning?',opts:['API speed','Managing multiple versions of an API to maintain backward compatibility','API security','API documentation'],ans:1,exp:'API versioning (v1, v2) allows changes without breaking existing clients'},
      {q:'What is a 401 vs 403 status code?',opts:['Both mean not found','401 = Unauthorized (not authenticated); 403 = Forbidden (authenticated but no permission)','Both mean server error','401 = Forbidden; 403 = Unauthorized'],ans:1,exp:'401 = not authenticated; 403 = authenticated but lacks permission to access resource'},
      {q:'What is request throttling?',opts:['Speeding up requests','Limiting number of API requests a client can make in a time period','Caching responses','Compressing requests'],ans:1,exp:'Throttling limits API request rate to prevent abuse and ensure fair usage'},
      {q:'What is an API key?',opts:['A database key','Unique identifier used to authenticate API requests','A password','A token'],ans:1,exp:'API key is a unique string passed with requests to identify and authenticate the calling application'},
      {q:'What is GraphQL?',opts:['A database','Query language for APIs allowing clients to request exactly the data they need','A REST framework','A testing tool'],ans:1,exp:'GraphQL is a query language for APIs where clients specify exactly what data they need'}
    ]},
    {title:'QA Mock â€“ Set D (Performance Testing)',desc:'Load, stress and performance testing concepts',duration:45,level:'Hard',questions:[
      {q:'What is a baseline in performance testing?',opts:['A starting point','Reference performance metrics used to compare future test results','A load test','A stress test'],ans:1,exp:'Baseline establishes normal performance metrics to compare against after changes'},
      {q:'What is think time in load testing?',opts:['Server processing time','Simulated delay between user actions to mimic real user behavior','Network latency','Database query time'],ans:1,exp:'Think time simulates the time a real user pauses between actions'},
      {q:'What is a virtual user (VU)?',opts:['A real user','Simulated user in a load test that executes test scripts','A test case','A test thread'],ans:1,exp:'Virtual user simulates a real user\'s behavior in load testing tools like JMeter'},
      {q:'What is the 90th percentile response time?',opts:['Average response time','90% of requests completed within this time','Maximum response time','Minimum response time'],ans:1,exp:'90th percentile: 90% of requests completed within this time; useful for understanding typical user experience'},
      {q:'What is a bottleneck in performance?',opts:['A fast component','A component that limits overall system performance','A slow network','A database'],ans:1,exp:'Bottleneck is the component that constrains overall system throughput or response time'},
      {q:'What is soak testing?',opts:['Testing with high load','Running system under normal load for extended period to detect memory leaks','Stress testing','Spike testing'],ans:1,exp:'Soak (endurance) testing runs system under normal load for long duration to find memory leaks'},
      {q:'What is spike testing?',opts:['Gradual load increase','Testing system response to sudden large increase in load','Soak testing','Baseline testing'],ans:1,exp:'Spike testing verifies system handles sudden dramatic increases in load'},
      {q:'What is Apdex score?',opts:['A performance metric','Application Performance Index â€” measures user satisfaction with response times','A load testing tool','A monitoring tool'],ans:1,exp:'Apdex = Application Performance Index, measures user satisfaction based on response time thresholds'},
      {q:'What is a performance SLA?',opts:['A deployment agreement','Agreed performance targets (response time, availability) between provider and client','A security agreement','A testing agreement'],ans:1,exp:'Performance SLA defines measurable performance commitments like max response time and uptime'},
      {q:'What is profiling in performance testing?',opts:['User profiling','Analyzing application to identify performance bottlenecks in code','Load testing','Stress testing'],ans:1,exp:'Profiling analyzes code execution to identify slow functions and memory usage'}
    ]},
    {title:'QA Mock â€“ Set E (Full Simulation)',desc:'Complete QA simulation: manual + automation + API + performance',duration:60,level:'Hard',questions:[
      {q:'What is the V-model in testing?',opts:['A testing tool','Development model where each development phase has corresponding testing phase','A CI/CD model','An agile model'],ans:1,exp:'V-model: each development phase (requirements, design, coding) maps to a testing phase'},
      {q:'What is shift-right testing?',opts:['Testing early','Testing in production to gather real user feedback','Testing in staging','Manual testing'],ans:1,exp:'Shift-right testing monitors and tests in production to gather real-world feedback'},
      {q:'What is mutation testing?',opts:['Testing mutations','Introducing small code changes (mutations) to verify tests catch them','Performance testing','Security testing'],ans:1,exp:'Mutation testing modifies code slightly to check if tests detect the changes'},
      {q:'What is a test double?',opts:['Two test cases','Generic term for any test replacement (stub, mock, fake, spy)','A duplicate test','A test framework'],ans:1,exp:'Test double is a generic term for objects that replace real dependencies in tests'},
      {q:'What is behavior-driven development (BDD)?',opts:['A testing tool','Development approach using natural language to describe system behavior','A CI/CD approach','A database approach'],ans:1,exp:'BDD uses Given/When/Then scenarios in natural language to define and test behavior'},
      {q:'What is test-driven development (TDD)?',opts:['Writing tests after code','Writing tests before code, then writing code to make tests pass','A testing tool','A CI/CD approach'],ans:1,exp:'TDD: write failing test â†’ write minimal code to pass â†’ refactor (Red-Green-Refactor)'},
      {q:'What is a test harness?',opts:['A physical harness','Collection of software and test data for testing a unit in isolation','A test plan','A test suite'],ans:1,exp:'Test harness provides the environment and tools needed to run automated tests'},
      {q:'What is risk-based testing?',opts:['Random testing','Prioritizing tests based on risk of failure and business impact','Performance testing','Security testing'],ans:1,exp:'Risk-based testing focuses effort on areas with highest probability and impact of failure'},
      {q:'What is a test oracle?',opts:['A database','Mechanism to determine expected test outcome to compare against actual result','A testing tool','A test case'],ans:1,exp:'Test oracle determines the expected result to verify if the system output is correct'},
      {q:'What is continuous testing in DevOps?',opts:['Manual testing','Automated testing integrated throughout CI/CD pipeline for fast feedback','Weekly testing','Regression testing only'],ans:1,exp:'Continuous testing runs automated tests at every pipeline stage to provide immediate quality feedback'}
    ]}
  ]
};

QB['generic_cloud'] = {
  papers:[
    {title:'Cloud Engineer â€“ Cloud Fundamentals',year:'2023',duration:35,topic:'Cloud Basics',questions:[
      {q:'What are the three main cloud service models?',opts:['IaaS, PaaS, SaaS','Hardware, Software, Network','Public, Private, Hybrid','None'],ans:0,exp:'IaaS (Infrastructure), PaaS (Platform), SaaS (Software) are the three main cloud service models'},
      {q:'What is a public cloud?',opts:['Private infrastructure','Cloud services offered over the internet by third-party providers','On-premise servers','A hybrid cloud'],ans:1,exp:'Public cloud services are owned and operated by third-party providers (AWS, Azure, GCP)'},
      {q:'What is a hybrid cloud?',opts:['Only public cloud','Combination of public and private cloud environments','Only private cloud','A multi-cloud'],ans:1,exp:'Hybrid cloud combines on-premises/private cloud with public cloud services'},
      {q:'What is cloud elasticity?',opts:['Cloud flexibility','Ability to automatically scale resources up or down based on demand','Cloud security','Cloud storage'],ans:1,exp:'Elasticity = automatic scaling of resources to match workload demand'},
      {q:'What is a cloud availability zone?',opts:['A geographic region','Isolated data center within a region for fault tolerance','A CDN node','A VPC'],ans:1,exp:'Availability zone is an isolated data center within a region, providing redundancy'},
      {q:'What is the shared responsibility model?',opts:['Sharing costs','Division of security responsibilities between cloud provider and customer','Sharing resources','Sharing data'],ans:1,exp:'Shared responsibility: provider secures infrastructure; customer secures data and applications'},
      {q:'What is cloud bursting?',opts:['Cloud failure','Using public cloud to handle overflow when private cloud reaches capacity','Cloud scaling','Cloud backup'],ans:1,exp:'Cloud bursting = using public cloud resources when private cloud capacity is exceeded'},
      {q:'What is a managed service?',opts:['Self-managed service','Cloud service where provider handles infrastructure management','An on-premise service','A legacy service'],ans:1,exp:'Managed service = cloud provider handles patching, scaling and maintenance'},
      {q:'What is multi-cloud?',opts:['Multiple regions','Using services from multiple cloud providers','Multiple accounts','Multiple VPCs'],ans:1,exp:'Multi-cloud strategy uses services from multiple cloud providers to avoid vendor lock-in'},
      {q:'What is cloud migration?',opts:['Moving offices','Moving applications and data from on-premises to cloud','Cloud backup','Cloud scaling'],ans:1,exp:'Cloud migration moves workloads, data and applications from on-premises to cloud environments'}
    ]},
    {title:'Cloud Engineer â€“ Networking & Security',year:'2023',duration:35,topic:'Cloud Networking',questions:[
      {q:'What is a subnet?',opts:['A full network','A subdivision of a network with its own IP range','A VPC','A security group'],ans:1,exp:'Subnet divides a network into smaller segments with their own IP address ranges'},
      {q:'What is a NAT gateway?',opts:['A network switch','Allows private subnet instances to access internet without being publicly accessible','A load balancer','A VPN gateway'],ans:1,exp:'NAT gateway enables outbound internet access for private subnet resources'},
      {q:'What is a VPN in cloud context?',opts:['A virtual PC','Encrypted connection between on-premises network and cloud VPC','A CDN','A load balancer'],ans:1,exp:'VPN creates encrypted tunnel between on-premises infrastructure and cloud network'},
      {q:'What is IAM in cloud?',opts:['A monitoring tool','Identity and Access Management â€” controls who can access what resources','A networking tool','A storage service'],ans:1,exp:'IAM manages authentication and authorization for cloud resources'},
      {q:'What is the principle of least privilege?',opts:['Give all permissions','Grant only minimum permissions needed to perform a task','Give no permissions','Give admin access'],ans:1,exp:'Least privilege = grant only the minimum permissions required for a user/service to function'},
      {q:'What is encryption at rest?',opts:['Encrypting data in transit','Encrypting stored data to protect it if storage media is compromised','Encrypting code','Encrypting logs'],ans:1,exp:'Encryption at rest protects stored data (databases, files) from unauthorized access'},
      {q:'What is a DDoS attack?',opts:['A SQL attack','Distributed Denial of Service â€” overwhelming a service with traffic to make it unavailable','An XSS attack','A phishing attack'],ans:1,exp:'DDoS floods a service with traffic from multiple sources to exhaust resources and cause downtime'},
      {q:'What is a WAF?',opts:['A network protocol','Web Application Firewall â€” filters malicious HTTP traffic','A VPN','A CDN'],ans:1,exp:'WAF protects web applications by filtering and monitoring HTTP traffic for malicious patterns'},
      {q:'What is MFA?',opts:['A cloud service','Multi-Factor Authentication â€” requires multiple verification methods','A monitoring tool','A networking protocol'],ans:1,exp:'MFA requires two or more verification factors (password + OTP) for authentication'},
      {q:'What is a private endpoint?',opts:['A public URL','Private connection to a cloud service without traversing public internet','A VPN','A NAT gateway'],ans:1,exp:'Private endpoint connects to cloud services over private network, not public internet'}
    ]},
    {title:'Cloud Engineer â€“ Storage & Databases',year:'2022',duration:35,topic:'Storage/DB',questions:[
      {q:'What is object storage?',opts:['Block storage','Storage for unstructured data as objects with metadata (S3, GCS)','File storage','Database storage'],ans:1,exp:'Object storage stores data as objects with metadata, ideal for unstructured data like images and videos'},
      {q:'What is block storage?',opts:['Object storage','Raw storage volumes attached to instances, like virtual hard drives','File storage','Archive storage'],ans:1,exp:'Block storage provides raw storage volumes (EBS, Azure Disk) attached to compute instances'},
      {q:'What is a managed database service?',opts:['Self-managed database','Cloud-hosted database where provider handles patching, backups and scaling','An on-premise database','A NoSQL database'],ans:1,exp:'Managed DB service (RDS, Cloud SQL) handles infrastructure management automatically'},
      {q:'What is database replication?',opts:['Backing up database','Copying data to one or more replica databases for availability and read scaling','Encrypting database','Indexing database'],ans:1,exp:'Replication copies data to replicas for high availability and read performance'},
      {q:'What is a data lifecycle policy?',opts:['Data deletion only','Rules for automatically transitioning or deleting data based on age','Data backup','Data encryption'],ans:1,exp:'Lifecycle policy automatically moves data to cheaper storage tiers or deletes it after defined periods'},
      {q:'What is CDN caching?',opts:['Server caching','Storing content at edge locations closer to users for faster delivery','Database caching','Application caching'],ans:1,exp:'CDN caches content at geographically distributed edge locations to reduce latency'},
      {q:'What is a read replica?',opts:['A backup','Copy of database that handles read queries to reduce load on primary','A write replica','A cache'],ans:1,exp:'Read replica offloads read traffic from primary database, improving read performance'},
      {q:'What is database failover?',opts:['Database backup','Automatic switching to standby database when primary fails','Database scaling','Database migration'],ans:1,exp:'Failover automatically promotes standby database to primary when primary becomes unavailable'},
      {q:'What is cold storage?',opts:['Fast storage','Low-cost storage for infrequently accessed data with higher retrieval time','Hot storage','Warm storage'],ans:1,exp:'Cold storage (Glacier, Archive) is cheap but slow, for data accessed rarely'},
      {q:'What is data tiering?',opts:['Data sorting','Moving data between storage tiers based on access frequency and cost','Data encryption','Data compression'],ans:1,exp:'Data tiering automatically moves data between hot, warm and cold storage based on access patterns'}
    ]},
    {title:'Cloud Engineer â€“ Cost & Architecture',year:'2022',duration:35,topic:'Architecture',questions:[
      {q:'What is the Well-Architected Framework?',opts:['A programming framework','Cloud best practices across 5 pillars: operational excellence, security, reliability, performance, cost','A CI/CD framework','A testing framework'],ans:1,exp:'AWS Well-Architected Framework provides best practices across 5 pillars for cloud architecture'},
      {q:'What is FinOps?',opts:['Financial software','Practice of managing cloud costs through collaboration between finance, tech and business','A cloud service','A monitoring tool'],ans:1,exp:'FinOps = cloud financial management, optimizing cloud spend through cross-team collaboration'},
      {q:'What is reserved instance pricing?',opts:['Pay per use','Committing to use for 1-3 years for significant discount over on-demand pricing','Spot pricing','Free tier'],ans:1,exp:'Reserved instances offer up to 75% discount in exchange for 1 or 3-year commitment'},
      {q:'What is spot/preemptible instance?',opts:['Reserved instance','Unused cloud capacity offered at steep discount, can be reclaimed anytime','On-demand instance','Free tier'],ans:1,exp:'Spot instances use spare capacity at up to 90% discount but can be interrupted with short notice'},
      {q:'What is a serverless architecture?',opts:['No servers','Architecture where cloud provider manages servers; you pay only for execution time','A container architecture','A VM architecture'],ans:1,exp:'Serverless (Lambda, Cloud Functions) runs code without managing servers, billing per execution'},
      {q:'What is event-driven architecture?',opts:['Scheduled tasks','System where components communicate through events/messages asynchronously','Synchronous architecture','Monolithic architecture'],ans:1,exp:'Event-driven architecture uses events to trigger and communicate between decoupled services'},
      {q:'What is a cloud cost anomaly?',opts:['Normal spending','Unexpected spike in cloud costs that deviates from normal patterns','A billing error','A discount'],ans:1,exp:'Cost anomaly is an unexpected increase in cloud spending that requires investigation'},
      {q:'What is right-sizing?',opts:['Buying largest instance','Matching instance size to actual workload requirements to optimize cost','Overprovisioning','Underprovisioning'],ans:1,exp:'Right-sizing selects the most appropriate instance type and size for the actual workload'},
      {q:'What is a landing zone?',opts:['An airport','Pre-configured, secure multi-account cloud environment following best practices','A VPC','A region'],ans:1,exp:'Landing zone is a well-architected, multi-account cloud environment baseline for organizations'},
      {q:'What is cloud governance?',opts:['Cloud management','Policies, processes and controls ensuring cloud usage aligns with business and compliance requirements','Cloud monitoring','Cloud billing'],ans:1,exp:'Cloud governance establishes policies for security, compliance, cost and operational standards'}
    ]}
  ],
  mocks:[
    {title:'Cloud Mock â€“ Set A (Fundamentals)',desc:'Cloud concepts, service models and deployment types',duration:40,level:'Easy',questions:[
      {q:'What does SaaS mean?',opts:['Software as a Service','Server as a Service','Storage as a Service','Security as a Service'],ans:0,exp:'SaaS = Software as a Service; software delivered over internet (Gmail, Salesforce)'},
      {q:'What is cloud scalability?',opts:['Cloud security','Ability to increase or decrease resources to handle changing workloads','Cloud storage','Cloud networking'],ans:1,exp:'Scalability = ability to handle growing workloads by adding resources'},
      {q:'What is high availability?',opts:['Fast performance','System design ensuring minimal downtime through redundancy','High security','High storage'],ans:1,exp:'High availability ensures system remains operational with minimal downtime, typically 99.9%+'},
      {q:'What is a cloud region?',opts:['A data center','Geographic area containing multiple availability zones','A VPC','A subnet'],ans:1,exp:'Cloud region is a geographic area (us-east-1) with multiple isolated availability zones'},
      {q:'What is pay-as-you-go pricing?',opts:['Annual subscription','Paying only for resources consumed, with no upfront commitment','Reserved pricing','Free tier'],ans:1,exp:'Pay-as-you-go = consumption-based pricing; you pay only for what you use'},
      {q:'What is cloud vendor lock-in?',opts:['A security feature','Dependency on a specific cloud provider making it hard to switch','A pricing model','A networking feature'],ans:1,exp:'Vendor lock-in occurs when switching cloud providers is difficult due to proprietary services'},
      {q:'What is a cloud marketplace?',opts:['An online store','Platform where vendors offer pre-built solutions deployable on cloud','A monitoring tool','A CI/CD tool'],ans:1,exp:'Cloud marketplace offers third-party software and services deployable on the cloud platform'},
      {q:'What is cloud compliance?',opts:['Cloud performance','Meeting regulatory and legal requirements for data handling in the cloud','Cloud security','Cloud cost'],ans:1,exp:'Cloud compliance ensures cloud usage meets regulations (GDPR, HIPAA, SOC2)'},
      {q:'What is a cloud SLA?',opts:['A deployment tool','Service Level Agreement defining uptime and performance guarantees','A security policy','A pricing model'],ans:1,exp:'Cloud SLA defines the provider\'s commitments for uptime, performance and support'},
      {q:'What is cloud-native?',opts:['An app running on-premise','Applications designed specifically to run in cloud environments','A legacy app','A desktop app'],ans:1,exp:'Cloud-native apps leverage cloud services: containers, microservices, CI/CD, auto-scaling'}
    ]},
    {title:'Cloud Mock â€“ Set B (AWS/Azure/GCP)',desc:'Major cloud platform services and concepts',duration:45,level:'Medium',questions:[
      {q:'What is AWS S3?',opts:['A compute service','Object storage service for storing and retrieving any amount of data','A database service','A networking service'],ans:1,exp:'S3 = Simple Storage Service; AWS object storage for files, backups, static websites'},
      {q:'What is AWS EC2?',opts:['A storage service','Virtual server (compute) instances in the cloud','A database service','A networking service'],ans:1,exp:'EC2 = Elastic Compute Cloud; provides resizable virtual servers in AWS'},
      {q:'What is Azure Active Directory?',opts:['A file storage','Cloud-based identity and access management service','A compute service','A database service'],ans:1,exp:'Azure AD is Microsoft\'s cloud identity service for authentication and authorization'},
      {q:'What is Google Cloud BigQuery?',opts:['A compute service','Serverless, highly scalable data warehouse for analytics','A storage service','A networking service'],ans:1,exp:'BigQuery is Google\'s serverless, petabyte-scale data warehouse for analytics'},
      {q:'What is AWS Lambda?',opts:['A storage service','Serverless compute service that runs code in response to events','A database service','A networking service'],ans:1,exp:'Lambda runs code without provisioning servers, billing only for execution time'},
      {q:'What is Azure Blob Storage?',opts:['A compute service','Microsoft\'s object storage for unstructured data','A database service','A networking service'],ans:1,exp:'Azure Blob Storage is Microsoft\'s object storage for unstructured data like images and videos'},
      {q:'What is AWS RDS?',opts:['A compute service','Managed relational database service supporting MySQL, PostgreSQL, etc.','A storage service','A networking service'],ans:1,exp:'RDS = Relational Database Service; managed database with automated backups and patching'},
      {q:'What is GCP Cloud Run?',opts:['A storage service','Fully managed serverless platform for containerized applications','A database service','A networking service'],ans:1,exp:'Cloud Run runs containerized applications in a fully managed serverless environment'},
      {q:'What is AWS CloudWatch?',opts:['A compute service','Monitoring and observability service for AWS resources and applications','A storage service','A database service'],ans:1,exp:'CloudWatch collects metrics, logs and events from AWS services for monitoring and alerting'},
      {q:'What is Azure DevOps?',opts:['A storage service','Suite of development tools for CI/CD, repos, boards and testing','A database service','A compute service'],ans:1,exp:'Azure DevOps provides tools for planning, developing, testing and deploying applications'}
    ]},
    {title:'Cloud Mock â€“ Set C (Security & Compliance)',desc:'Cloud security, IAM and compliance frameworks',duration:45,level:'Hard',questions:[
      {q:'What is zero trust security?',opts:['Trust everyone','Never trust, always verify â€” authenticate every request regardless of location','Trust internal network','Trust cloud provider'],ans:1,exp:'Zero trust assumes no implicit trust; every request must be authenticated and authorized'},
      {q:'What is RBAC?',opts:['A programming concept','Role-Based Access Control â€” permissions assigned based on user roles','A networking protocol','A storage concept'],ans:1,exp:'RBAC assigns permissions to roles, and users are assigned roles rather than individual permissions'},
      {q:'What is data sovereignty?',opts:['Data ownership','Legal requirement that data is subject to laws of the country where it is stored','Data security','Data backup'],ans:1,exp:'Data sovereignty means data must comply with laws of the country where it physically resides'},
      {q:'What is GDPR?',opts:['A cloud service','General Data Protection Regulation â€” EU law governing personal data protection','A security tool','A compliance framework'],ans:1,exp:'GDPR is EU regulation requiring organizations to protect personal data of EU citizens'},
      {q:'What is a cloud security posture management (CSPM) tool?',opts:['A monitoring tool','Tool that continuously monitors cloud configuration for security risks and compliance violations','A CI/CD tool','A networking tool'],ans:1,exp:'CSPM tools identify misconfigurations and compliance violations in cloud environments'},
      {q:'What is encryption in transit?',opts:['Encrypting stored data','Encrypting data while it is being transmitted over networks (TLS/SSL)','Encrypting code','Encrypting logs'],ans:1,exp:'Encryption in transit (TLS) protects data from interception while moving between systems'},
      {q:'What is a service account?',opts:['A user account','Non-human identity used by applications and services to authenticate to cloud APIs','An admin account','A guest account'],ans:1,exp:'Service account is a special account for applications/services to authenticate to cloud resources'},
      {q:'What is SOC 2 compliance?',opts:['A security tool','Auditing standard for service organizations covering security, availability and confidentiality','A cloud service','A programming standard'],ans:1,exp:'SOC 2 is an auditing standard verifying service providers securely manage customer data'},
      {q:'What is key management service (KMS)?',opts:['A password manager','Cloud service for creating and managing cryptographic keys for encryption','A monitoring service','A networking service'],ans:1,exp:'KMS manages encryption keys used to protect data, providing centralized key lifecycle management'},
      {q:'What is a security audit log?',opts:['A performance log','Record of all security-relevant events and actions for compliance and forensics','An error log','A deployment log'],ans:1,exp:'Security audit logs record who did what and when, essential for compliance and incident investigation'}
    ]},
    {title:'Cloud Mock â€“ Set D (Architecture & Design)',desc:'Cloud architecture patterns and best practices',duration:50,level:'Hard',questions:[
      {q:'What is the strangler fig pattern?',opts:['A plant pattern','Gradually replacing legacy system by routing traffic to new services incrementally','A deployment pattern','A security pattern'],ans:1,exp:'Strangler fig pattern incrementally replaces legacy system by routing features to new microservices'},
      {q:'What is a saga pattern?',opts:['A story pattern','Managing distributed transactions across microservices using a sequence of local transactions','A deployment pattern','A security pattern'],ans:1,exp:'Saga pattern manages long-running transactions across microservices using compensating transactions'},
      {q:'What is CQRS?',opts:['A cloud service','Command Query Responsibility Segregation â€” separate models for reads and writes','A security pattern','A networking pattern'],ans:1,exp:'CQRS separates read (query) and write (command) operations for better scalability'},
      {q:'What is an API gateway?',opts:['A network gateway','Single entry point for all client requests, handling routing, auth and rate limiting','A load balancer','A CDN'],ans:1,exp:'API gateway acts as reverse proxy, routing requests to microservices and handling cross-cutting concerns'},
      {q:'What is the bulkhead pattern?',opts:['A ship component','Isolating components so failure in one does not cascade to others','A deployment pattern','A security pattern'],ans:1,exp:'Bulkhead isolates failures by partitioning resources, preventing cascading failures'},
      {q:'What is eventual consistency in distributed systems?',opts:['Immediate consistency','System guarantees data will become consistent across nodes eventually','No consistency','Strong consistency'],ans:1,exp:'Eventual consistency: all nodes will converge to same value given enough time without updates'},
      {q:'What is a distributed cache?',opts:['A local cache','Cache shared across multiple servers for consistent data access','A database cache','A browser cache'],ans:1,exp:'Distributed cache (Redis, Memcached) stores data across multiple nodes for shared fast access'},
      {q:'What is the outbox pattern?',opts:['An email pattern','Ensuring reliable message publishing by storing events in database before publishing','A deployment pattern','A security pattern'],ans:1,exp:'Outbox pattern stores events in a database table atomically with business data, then publishes them'},
      {q:'What is a sidecar proxy?',opts:['A motorcycle sidecar','Container running alongside main app handling networking concerns (Envoy, Linkerd)','A load balancer','A CDN'],ans:1,exp:'Sidecar proxy intercepts network traffic for service mesh features: observability, security, routing'},
      {q:'What is chaos engineering in cloud?',opts:['Messy code','Intentionally injecting failures to test cloud system resilience','A deployment strategy','A monitoring approach'],ans:1,exp:'Chaos engineering deliberately introduces failures (instance termination, network latency) to test resilience'}
    ]},
    {title:'Cloud Mock â€“ Set E (Full Simulation)',desc:'Complete cloud engineer simulation across all domains',duration:60,level:'Hard',questions:[
      {q:'What is the difference between horizontal and vertical scaling?',opts:['No difference','Horizontal = add more servers; Vertical = add more power to existing server','Vertical = add servers','Horizontal = add power'],ans:1,exp:'Horizontal scaling adds more instances; vertical scaling increases CPU/RAM of existing instance'},
      {q:'What is a content delivery network (CDN)?',opts:['A database network','Distributed network of servers delivering content from locations closest to users','A VPN','A load balancer'],ans:1,exp:'CDN caches content at edge locations worldwide to reduce latency for end users'},
      {q:'What is infrastructure drift?',opts:['Cloud migration','When actual infrastructure state diverges from the desired state defined in IaC','A deployment issue','A security issue'],ans:1,exp:'Infrastructure drift occurs when manual changes cause actual state to differ from IaC-defined state'},
      {q:'What is a cloud cost optimization strategy?',opts:['Spend more','Right-sizing, reserved instances, spot instances, auto-scaling and eliminating waste','Use only on-demand','Use largest instances'],ans:1,exp:'Cost optimization combines right-sizing, reserved/spot instances, auto-scaling and removing unused resources'},
      {q:'What is a blue-green deployment in cloud?',opts:['A color scheme','Running two identical environments; switch traffic from blue to green for zero-downtime','A testing method','A monitoring strategy'],ans:1,exp:'Blue-green deployment maintains two identical environments, switching traffic for zero-downtime releases'},
      {q:'What is cloud observability?',opts:['Monitoring only','Ability to understand cloud system state through metrics, logs and traces','Logging only','Alerting only'],ans:1,exp:'Cloud observability combines metrics, logs and distributed traces to understand system behavior'},
      {q:'What is a cloud migration strategy (6 Rs)?',opts:['A programming pattern','Rehost, Replatform, Repurchase, Refactor, Retire, Retain','A security framework','A testing framework'],ans:1,exp:'6 Rs: Rehost (lift & shift), Replatform, Repurchase, Refactor, Retire, Retain'},
      {q:'What is a cloud-native database?',opts:['An on-premise database','Database designed for cloud: distributed, auto-scaling, managed (DynamoDB, Cosmos DB)','A legacy database','A file database'],ans:1,exp:'Cloud-native databases are built for cloud: distributed, auto-scaling, fully managed'},
      {q:'What is GitOps for cloud infrastructure?',opts:['A Git plugin','Using Git as single source of truth for cloud infrastructure state and deployments','A CI/CD tool','A monitoring tool'],ans:1,exp:'GitOps manages cloud infrastructure through Git: changes via PRs, automated reconciliation'},
      {q:'What is a cloud center of excellence (CCoE)?',opts:['A cloud data center','Cross-functional team establishing cloud best practices, governance and enablement','A cloud service','A monitoring team'],ans:1,exp:'CCoE is a team that defines cloud strategy, standards and best practices for the organization'}
    ]}
  ]
};

QB['generic_ba'] = {
  papers:[
    {title:'Business Analyst â€“ Requirements & Analysis',year:'2023',duration:35,topic:'Requirements',questions:[
      {q:'What is a BRD?',opts:['A bug report','Business Requirements Document â€” captures high-level business needs','A test plan','A project plan'],ans:1,exp:'BRD documents the business needs and objectives that a project must address'},
      {q:'What is a use case?',opts:['A test case','Description of how a user interacts with a system to achieve a goal','A user story','A requirement'],ans:1,exp:'Use case describes a sequence of interactions between user and system to accomplish a goal'},
      {q:'What is a user story?',opts:['A use case','Short description of a feature from end-user perspective: As a [user] I want [goal] so that [benefit]','A BRD','A test case'],ans:1,exp:'User story: "As a [user], I want [feature] so that [benefit]" â€” captures user needs concisely'},
      {q:'What is gap analysis?',opts:['A performance test','Comparing current state to desired state to identify gaps','A risk analysis','A cost analysis'],ans:1,exp:'Gap analysis identifies the difference between current state and desired future state'},
      {q:'What is a stakeholder?',opts:['A shareholder','Anyone with an interest in or affected by a project','A developer','A tester'],ans:1,exp:'Stakeholder = anyone who has an interest in or is affected by the project outcome'},
      {q:'What is requirements elicitation?',opts:['Writing requirements','Process of gathering requirements from stakeholders through interviews, workshops, etc.','Testing requirements','Documenting requirements'],ans:1,exp:'Elicitation gathers requirements from stakeholders using interviews, workshops, surveys and observation'},
      {q:'What is a functional requirement?',opts:['A non-functional requirement','Specifies what the system should do â€” features and functions','A performance requirement','A security requirement'],ans:1,exp:'Functional requirements define specific behaviors and functions the system must perform'},
      {q:'What is a non-functional requirement?',opts:['A functional requirement','Specifies how the system should perform â€” quality attributes like speed, security, scalability','A feature requirement','A user story'],ans:1,exp:'Non-functional requirements define quality attributes: performance, security, usability, reliability'},
      {q:'What is a process flow diagram?',opts:['A network diagram','Visual representation of steps in a business process','A data model','A system architecture'],ans:1,exp:'Process flow diagram maps the sequence of steps, decisions and actors in a business process'},
      {q:'What is MoSCoW prioritization?',opts:['A city','Must have, Should have, Could have, Won\'t have â€” requirement prioritization technique','A testing method','A project management tool'],ans:1,exp:'MoSCoW: Must have (critical), Should have (important), Could have (nice), Won\'t have (excluded)'}
    ]},
    {title:'Business Analyst â€“ Agile & Scrum',year:'2023',duration:30,topic:'Agile',questions:[
      {q:'What is a sprint?',opts:['A race','Time-boxed iteration (1-4 weeks) in Scrum where a set of work is completed','A release','A meeting'],ans:1,exp:'Sprint is a fixed-length iteration in Scrum, typically 1-4 weeks, producing a potentially shippable increment'},
      {q:'What is a product backlog?',opts:['A bug list','Prioritized list of all features, requirements and fixes for a product','A sprint backlog','A release plan'],ans:1,exp:'Product backlog is an ordered list of everything needed in the product, maintained by the Product Owner'},
      {q:'What is a sprint retrospective?',opts:['Sprint planning','Meeting at end of sprint to reflect on process and identify improvements','Sprint review','Daily standup'],ans:1,exp:'Retrospective: team reflects on what went well, what to improve and action items for next sprint'},
      {q:'What is velocity in Agile?',opts:['Speed of development','Amount of work a team completes in a sprint, measured in story points','Number of bugs fixed','Number of features delivered'],ans:1,exp:'Velocity = story points completed per sprint; used for forecasting future sprint capacity'},
      {q:'What is a definition of done (DoD)?',opts:['Project completion','Shared understanding of what "complete" means for a user story or sprint','A test plan','A release criteria'],ans:1,exp:'DoD is a checklist of criteria that must be met before a user story is considered complete'},
      {q:'What is a burndown chart?',opts:['A performance chart','Graph showing remaining work vs time in a sprint or release','A velocity chart','A bug chart'],ans:1,exp:'Burndown chart tracks remaining work over time, showing if team is on track to complete sprint'},
      {q:'What is the role of a Product Owner?',opts:['Technical lead','Represents business stakeholders, owns product backlog and prioritizes features','Scrum Master','Developer'],ans:1,exp:'Product Owner defines product vision, manages backlog and prioritizes features based on business value'},
      {q:'What is a daily standup?',opts:['A daily exercise','15-minute daily meeting: what did I do, what will I do, any blockers','A sprint review','A retrospective'],ans:1,exp:'Daily standup: each team member shares yesterday\'s work, today\'s plan and any impediments'},
      {q:'What is Kanban?',opts:['A Japanese food','Agile framework using visual board to manage workflow and limit work in progress','A Scrum ceremony','A project management tool'],ans:1,exp:'Kanban uses a visual board with columns (To Do, In Progress, Done) to manage and optimize workflow'},
      {q:'What is a spike in Agile?',opts:['A bug','Time-boxed research task to reduce uncertainty or explore a technical solution','A user story','A sprint'],ans:1,exp:'Spike is a time-boxed investigation to answer a question or reduce risk before committing to a solution'}
    ]},
    {title:'Business Analyst â€“ Data & Reporting',year:'2022',duration:35,topic:'Data Analysis',questions:[
      {q:'What is a KPI?',opts:['Key Process Integration','Key Performance Indicator â€” measurable value showing how effectively objectives are achieved','Key Product Initiative','Knowledge Performance Index'],ans:1,exp:'KPI = Key Performance Indicator, a quantifiable measure of performance against objectives'},
      {q:'What is root cause analysis?',opts:['Finding symptoms','Identifying the fundamental cause of a problem to prevent recurrence','A testing method','A risk analysis'],ans:1,exp:'Root cause analysis identifies the underlying cause of a problem, not just its symptoms'},
      {q:'What is a RACI matrix?',opts:['A risk matrix','Responsible, Accountable, Consulted, Informed â€” defines roles for tasks','A test matrix','A project plan'],ans:1,exp:'RACI matrix clarifies who is Responsible, Accountable, Consulted and Informed for each task'},
      {q:'What is data mapping?',opts:['Geographic mapping','Defining how data fields in source system correspond to fields in target system','Data visualization','Data storage'],ans:1,exp:'Data mapping defines relationships between source and target data fields for migration or integration'},
      {q:'What is a business case?',opts:['A legal case','Document justifying a project by analyzing costs, benefits, risks and alternatives','A test case','A use case'],ans:1,exp:'Business case justifies investment by comparing costs, benefits, risks and strategic alignment'},
      {q:'What is process improvement?',opts:['Hiring more staff','Identifying and implementing changes to make business processes more efficient','A testing method','A project plan'],ans:1,exp:'Process improvement analyzes current processes and implements changes to increase efficiency and quality'},
      {q:'What is a feasibility study?',opts:['A project plan','Assessment of whether a proposed project is practical and achievable','A risk analysis','A cost analysis'],ans:1,exp:'Feasibility study evaluates technical, financial, operational and legal viability of a project'},
      {q:'What is change management?',opts:['Changing code','Structured approach to transitioning individuals and organizations to a desired future state','A testing method','A project plan'],ans:1,exp:'Change management guides people through organizational changes to minimize resistance and maximize adoption'},
      {q:'What is a wireframe?',opts:['A physical wire','Low-fidelity visual representation of a UI layout showing structure without design details','A prototype','A mockup'],ans:1,exp:'Wireframe is a basic visual guide showing page structure, layout and functionality without visual design'},
      {q:'What is a prototype?',opts:['A wireframe','Working model of a system used to test concepts and gather feedback','A final product','A test case'],ans:1,exp:'Prototype is an early working model used to validate ideas and gather stakeholder feedback'}
    ]},
    {title:'Business Analyst â€“ Tools & Techniques',year:'2022',duration:30,topic:'BA Tools',questions:[
      {q:'What is JIRA used for?',opts:['Database management','Project and issue tracking tool for Agile teams','Code version control','UI design'],ans:1,exp:'JIRA is a project management tool for tracking issues, user stories and sprints in Agile teams'},
      {q:'What is Confluence used for?',opts:['Code management','Team collaboration and documentation wiki','Project tracking','UI design'],ans:1,exp:'Confluence is a team workspace for creating, sharing and collaborating on documentation'},
      {q:'What is a swimlane diagram?',opts:['A swimming pool diagram','Process flow diagram showing which actor/department is responsible for each step','A network diagram','A data model'],ans:1,exp:'Swimlane diagram divides process flow into lanes showing which team/person handles each step'},
      {q:'What is an entity-relationship diagram (ERD)?',opts:['A process diagram','Visual representation of database entities and their relationships','A network diagram','A system architecture'],ans:1,exp:'ERD shows database tables (entities), their attributes and relationships between them'},
      {q:'What is a decision tree?',opts:['A data structure','Diagram showing possible decisions and their consequences','A process flow','A risk matrix'],ans:1,exp:'Decision tree maps out possible decisions, their outcomes and probabilities for analysis'},
      {q:'What is a fishbone diagram?',opts:['A fish diagram','Cause-and-effect diagram identifying root causes of a problem','A process flow','A risk matrix'],ans:1,exp:'Fishbone (Ishikawa) diagram visually maps potential causes of a problem in categories'},
      {q:'What is a SIPOC diagram?',opts:['A process diagram','Suppliers, Inputs, Process, Outputs, Customers â€” high-level process overview','A risk matrix','A data model'],ans:1,exp:'SIPOC maps Suppliers, Inputs, Process steps, Outputs and Customers for a process'},
      {q:'What is a business process model (BPMN)?',opts:['A programming model','Standard notation for modeling business processes visually','A data model','A system architecture'],ans:1,exp:'BPMN provides standardized graphical notation for modeling business processes'},
      {q:'What is a traceability matrix?',opts:['A test matrix','Document linking requirements to test cases to ensure all requirements are tested','A risk matrix','A project plan'],ans:1,exp:'Requirements traceability matrix maps requirements to test cases, ensuring complete test coverage'},
      {q:'What is a proof of concept (PoC)?',opts:['A final product','Small-scale test to verify a concept is feasible before full implementation','A prototype','A wireframe'],ans:1,exp:'PoC validates that a concept or approach is technically feasible before committing resources'}
    ]}
  ],
  mocks:[
    {title:'BA Mock â€“ Set A (Requirements)',desc:'Requirements gathering, analysis and documentation',duration:40,level:'Easy',questions:[
      {q:'What is the difference between a requirement and a constraint?',opts:['No difference','Requirement = what system must do; Constraint = limitation on how it can be done','Constraint = what system must do','Requirement = limitation'],ans:1,exp:'Requirements define desired functionality; constraints are limitations (budget, technology, regulations)'},
      {q:'What is scope creep?',opts:['Project completion','Uncontrolled expansion of project scope without adjusting time, cost or resources','A testing issue','A deployment issue'],ans:1,exp:'Scope creep = gradual addition of features beyond original scope without proper change control'},
      {q:'What is a business process?',opts:['A technical process','Set of structured activities performed by people or systems to achieve a business objective','A software process','A testing process'],ans:1,exp:'Business process is a series of steps performed to achieve a specific business goal'},
      {q:'What is an acceptance criterion?',opts:['A test case','Conditions that must be met for a user story to be accepted by the Product Owner','A definition of done','A requirement'],ans:1,exp:'Acceptance criteria define specific conditions a feature must satisfy to be accepted'},
      {q:'What is a business rule?',opts:['A company policy','Specific constraint or condition that governs business behavior','A technical rule','A test rule'],ans:1,exp:'Business rule defines or constrains some aspect of business behavior (e.g., discount rules)'},
      {q:'What is an as-is process?',opts:['A future process','Current state of a business process before any changes','A desired process','A test process'],ans:1,exp:'As-is process documents the current state; to-be process documents the desired future state'},
      {q:'What is a to-be process?',opts:['A current process','Desired future state of a business process after improvements','A test process','A deployment process'],ans:1,exp:'To-be process defines the improved future state after process redesign'},
      {q:'What is requirements validation?',opts:['Writing requirements','Confirming requirements accurately reflect stakeholder needs and are feasible','Testing requirements','Documenting requirements'],ans:1,exp:'Validation ensures requirements are correct, complete, consistent and feasible'},
      {q:'What is a change request?',opts:['A bug report','Formal request to modify scope, requirements or deliverables','A test case','A user story'],ans:1,exp:'Change request formally documents a proposed change for review and approval'},
      {q:'What is a project charter?',opts:['A legal document','Document formally authorizing a project and defining its objectives and scope','A project plan','A business case'],ans:1,exp:'Project charter formally authorizes the project and gives the PM authority to apply resources'}
    ]},
    {title:'BA Mock â€“ Set B (Agile BA)',desc:'Agile methodology, Scrum and BA role in Agile',duration:40,level:'Medium',questions:[
      {q:'What is the BA\'s role in sprint planning?',opts:['No role','Helps clarify user stories, acceptance criteria and priorities for the sprint','Writes code','Tests features'],ans:1,exp:'BA clarifies requirements, acceptance criteria and helps prioritize backlog items for sprint planning'},
      {q:'What is story point estimation?',opts:['Time estimation','Relative measure of effort, complexity and uncertainty for a user story','Bug count','Feature count'],ans:1,exp:'Story points estimate relative effort/complexity using Fibonacci sequence (1,2,3,5,8,13)'},
      {q:'What is planning poker?',opts:['A card game','Consensus-based estimation technique where team members vote on story points','A project tool','A testing technique'],ans:1,exp:'Planning poker uses cards to estimate story points; team discusses until consensus is reached'},
      {q:'What is an epic?',opts:['A long story','Large user story that needs to be broken down into smaller stories','A sprint','A release'],ans:1,exp:'Epic is a large body of work that can be broken down into multiple user stories'},
      {q:'What is a product roadmap?',opts:['A geographic map','High-level visual summary of product vision and direction over time','A sprint plan','A backlog'],ans:1,exp:'Product roadmap communicates the product vision, direction and planned features over time'},
      {q:'What is continuous delivery in Agile context?',opts:['Manual deployment','Ensuring software is always in a releasable state through automated testing and deployment','Weekly releases','Monthly releases'],ans:1,exp:'Continuous delivery keeps software always deployable through automated testing and deployment pipelines'},
      {q:'What is a minimum viable product (MVP)?',opts:['A complete product','Product with just enough features to satisfy early customers and gather feedback','A prototype','A wireframe'],ans:1,exp:'MVP has minimum features needed to validate product hypothesis and gather real user feedback'},
      {q:'What is the Agile Manifesto?',opts:['A project plan','4 values and 12 principles guiding Agile software development','A testing framework','A deployment guide'],ans:1,exp:'Agile Manifesto: individuals over processes, working software over documentation, customer collaboration, responding to change'},
      {q:'What is a release plan?',opts:['A sprint plan','High-level plan showing which features will be delivered in which releases','A backlog','A roadmap'],ans:1,exp:'Release plan maps user stories/epics to specific releases with target dates'},
      {q:'What is impediment in Scrum?',opts:['A user story','Anything blocking the team from making progress','A bug','A requirement'],ans:1,exp:'Impediment is any obstacle preventing the team from completing their work; Scrum Master removes them'}
    ]},
    {title:'BA Mock â€“ Set C (Data & Reporting)',desc:'Data analysis, reporting and business intelligence for BAs',duration:40,level:'Medium',questions:[
      {q:'What is a dashboard?',opts:['A car dashboard','Visual display of key metrics and KPIs for monitoring business performance','A report','A database'],ans:1,exp:'Dashboard provides at-a-glance view of key business metrics and KPIs'},
      {q:'What is data-driven decision making?',opts:['Guessing','Making decisions based on data analysis rather than intuition','A testing method','A project method'],ans:1,exp:'Data-driven decisions use data analysis and metrics to guide business choices'},
      {q:'What is a pivot table?',opts:['A database table','Interactive table that summarizes and analyzes data from a larger dataset','A chart','A report'],ans:1,exp:'Pivot table summarizes large datasets, allowing dynamic grouping, filtering and aggregation'},
      {q:'What is trend analysis?',opts:['A statistical test','Examining data over time to identify patterns and predict future behavior','A risk analysis','A cost analysis'],ans:1,exp:'Trend analysis identifies patterns in historical data to forecast future performance'},
      {q:'What is benchmarking?',opts:['A performance test','Comparing performance metrics against industry standards or competitors','A testing method','A project method'],ans:1,exp:'Benchmarking compares your performance against best-in-class standards to identify improvement areas'},
      {q:'What is a cohort analysis?',opts:['A team analysis','Analyzing behavior of groups of users who share a common characteristic over time','A statistical test','A risk analysis'],ans:1,exp:'Cohort analysis tracks groups of users (same signup month) to understand retention and behavior'},
      {q:'What is a funnel analysis?',opts:['A chart type','Analyzing conversion rates at each stage of a user journey','A statistical test','A risk analysis'],ans:1,exp:'Funnel analysis shows how users progress through stages and where they drop off'},
      {q:'What is a heat map in business context?',opts:['A weather map','Color-coded visualization showing intensity of activity or performance across dimensions','A bar chart','A line chart'],ans:1,exp:'Heat map uses color to show where users click, scroll or where performance is high/low'},
      {q:'What is variance analysis?',opts:['A statistical test','Comparing actual performance against planned/budgeted performance to explain differences','A risk analysis','A cost analysis'],ans:1,exp:'Variance analysis identifies and explains differences between actual and expected results'},
      {q:'What is a balanced scorecard?',opts:['A financial report','Strategic management tool measuring performance across financial, customer, process and learning perspectives','A project plan','A risk matrix'],ans:1,exp:'Balanced scorecard measures performance across 4 perspectives: financial, customer, internal process, learning'}
    ]},
    {title:'BA Mock â€“ Set D (Stakeholder Management)',desc:'Communication, stakeholder management and presentation skills',duration:35,level:'Medium',questions:[
      {q:'What is stakeholder analysis?',opts:['A financial analysis','Identifying stakeholders and understanding their interests, influence and impact on a project','A risk analysis','A cost analysis'],ans:1,exp:'Stakeholder analysis maps stakeholders by their interest and influence to plan engagement strategy'},
      {q:'What is a communication plan?',opts:['A marketing plan','Document defining who needs what information, when and through what channel','A project plan','A test plan'],ans:1,exp:'Communication plan defines information needs, frequency, format and channels for each stakeholder'},
      {q:'What is active listening?',opts:['Hearing words','Fully concentrating, understanding and responding to what is being said','Taking notes','Asking questions'],ans:1,exp:'Active listening involves full attention, understanding, responding and remembering what is communicated'},
      {q:'What is a workshop in BA context?',opts:['A physical workshop','Structured meeting with stakeholders to gather requirements, solve problems or make decisions','A training session','A presentation'],ans:1,exp:'Workshop is a facilitated session bringing stakeholders together to achieve a specific outcome'},
      {q:'What is conflict resolution?',opts:['Avoiding conflict','Process of resolving disagreements between stakeholders constructively','A testing method','A project method'],ans:1,exp:'Conflict resolution addresses disagreements through negotiation, mediation or escalation'},
      {q:'What is an executive summary?',opts:['A full report','Brief overview of a document highlighting key findings and recommendations for senior stakeholders','A test summary','A project summary'],ans:1,exp:'Executive summary provides a concise overview for busy executives who need key points quickly'},
      {q:'What is a sign-off?',opts:['A signature','Formal approval from stakeholders confirming requirements or deliverables are accepted','A test approval','A deployment approval'],ans:1,exp:'Sign-off is formal stakeholder approval confirming they accept the requirements or deliverable'},
      {q:'What is requirements traceability?',opts:['Tracking bugs','Ability to trace requirements from origin through design, development and testing','Tracking deployments','Tracking costs'],ans:1,exp:'Requirements traceability ensures every requirement is implemented and tested throughout the project'},
      {q:'What is a lessons learned session?',opts:['A training session','Post-project review capturing what went well and what to improve for future projects','A retrospective','A post-mortem'],ans:1,exp:'Lessons learned documents successes and failures to improve future project performance'},
      {q:'What is a project status report?',opts:['A financial report','Regular update to stakeholders on project progress, risks and issues','A test report','A deployment report'],ans:1,exp:'Status report communicates project health: progress, milestones, risks, issues and next steps'}
    ]},
    {title:'BA Mock â€“ Set E (Full Simulation)',desc:'Complete BA simulation: requirements + Agile + data + stakeholders',duration:60,level:'Hard',questions:[
      {q:'What is the difference between a BA and a PM?',opts:['No difference','BA focuses on requirements and solutions; PM focuses on delivery, timeline and resources','PM focuses on requirements','BA manages timeline'],ans:1,exp:'BA defines what to build (requirements); PM manages how to build it (scope, time, cost, risk)'},
      {q:'What is a business capability?',opts:['A technical feature','What a business can do â€” a combination of people, processes and technology','A user story','A requirement'],ans:1,exp:'Business capability defines what an organization can do, independent of how it does it'},
      {q:'What is value stream mapping?',opts:['A geographic map','Visual tool showing all steps in delivering value to customer to identify waste','A process flow','A data model'],ans:1,exp:'Value stream mapping visualizes the flow of materials and information to identify waste and improvement opportunities'},
      {q:'What is a business architecture?',opts:['Building architecture','Blueprint of the enterprise showing business strategy, governance, organization and key processes','A technical architecture','A data architecture'],ans:1,exp:'Business architecture defines the structure of the enterprise: strategy, capabilities, processes and organization'},
      {q:'What is digital transformation?',opts:['Digitizing documents','Integrating digital technology into all areas of business, fundamentally changing operations and value delivery','A software project','A cloud migration'],ans:1,exp:'Digital transformation uses technology to fundamentally change how a business operates and delivers value'},
      {q:'What is a service blueprint?',opts:['A technical blueprint','Diagram showing all components of a service: customer actions, frontstage and backstage processes','A process flow','A wireframe'],ans:1,exp:'Service blueprint maps the entire service experience including customer journey and supporting processes'},
      {q:'What is an OKR?',opts:['A project plan','Objectives and Key Results â€” goal-setting framework linking objectives to measurable outcomes','A KPI','A KRA'],ans:1,exp:'OKR = Objectives (what to achieve) + Key Results (how to measure achievement)'},
      {q:'What is a business impact analysis?',opts:['A financial analysis','Assessment of how disruptions to business processes would impact the organization','A risk analysis','A cost analysis'],ans:1,exp:'BIA identifies critical business functions and the impact of their disruption on the organization'},
      {q:'What is process automation?',opts:['Manual process','Using technology to perform repetitive tasks automatically without human intervention','A testing method','A project method'],ans:1,exp:'Process automation uses software (RPA, workflows) to execute repetitive tasks automatically'},
      {q:'What is a business transformation?',opts:['A software upgrade','Fundamental change to how a business operates to achieve significant improvement in performance','A process improvement','A digital project'],ans:1,exp:'Business transformation is a large-scale change to strategy, processes, technology and culture'}
    ]}
  ]
};

QB['generic_prog'] = {
  papers: [
    {
      title:'Programming - Python Fundamentals',
      year:'2024', duration:35, topic:'Python',
      questions:[
        {q:'What is the output of print(type([]))?',opts:["<class 'list'>","<class 'tuple'>","<class 'dict'>","<class 'set'>"],ans:0,exp:'[] is a list literal in Python'},
        {q:'Which keyword is used to define a function in Python?',opts:['function','def','fun','define'],ans:1,exp:'Python uses "def" to define functions'},
        {q:'What does len("hello") return?',opts:['4','5','6','Error'],ans:1,exp:'len() counts characters: h-e-l-l-o = 5'},
        {q:'What is the output of 10 // 3?',opts:['3.33','3','4','Error'],ans:1,exp:'// is floor division, returns integer quotient'},
        {q:'Which of these creates an empty dictionary?',opts:['{}','[]','()','<>'],ans:0,exp:'{} creates an empty dict; [] is list, () is tuple'},
        {q:'What does range(5) produce?',opts:['1 to 5','0 to 5','0 to 4','1 to 4'],ans:2,exp:'range(5) = 0,1,2,3,4 (stops before 5)'},
        {q:'What is a lambda function?',opts:['A named function','An anonymous one-line function','A class method','A built-in function'],ans:1,exp:'Lambda creates anonymous functions: lambda x: x*2'},
        {q:'What does list.append() do?',opts:['Removes last item','Adds item to end','Adds item to start','Sorts the list'],ans:1,exp:'append() adds an element to the end of the list'},
        {q:'What is the output of bool(0)?',opts:['True','False','0','Error'],ans:1,exp:'0 is falsy in Python, bool(0) = False'},
        {q:'Which method removes whitespace from both ends of a string?',opts:['strip()','trim()','clean()','remove()'],ans:0,exp:'str.strip() removes leading and trailing whitespace'}
      ]
    },
    {
      title:'Programming - JavaScript Essentials',
      year:'2024', duration:35, topic:'JavaScript',
      questions:[
        {q:'What does typeof null return in JavaScript?',opts:['null','undefined','object','string'],ans:2,exp:'typeof null === "object" is a known JS quirk'},
        {q:'Which method adds an element to the end of an array?',opts:['push()','pop()','shift()','unshift()'],ans:0,exp:'push() appends to end; pop() removes from end'},
        {q:'What is the output of 2 + "3" in JavaScript?',opts:['5','23','Error','NaN'],ans:1,exp:'JS coerces 2 to string and concatenates: "23"'},
        {q:'What does === check?',opts:['Value only','Type only','Value and type','Reference'],ans:2,exp:'=== is strict equality: checks both value AND type'},
        {q:'Which keyword declares a block-scoped variable?',opts:['var','let','const','all of these'],ans:1,exp:'let is block-scoped; var is function-scoped'},
        {q:'What is a closure?',opts:['A loop','A function that remembers its outer scope','A class','An error handler'],ans:1,exp:'Closure = function that retains access to its lexical scope'},
        {q:'What does Array.map() return?',opts:['Same array modified','New array with transformed elements','Filtered array','Sorted array'],ans:1,exp:'map() returns a new array with each element transformed'},
        {q:'What is the purpose of async/await?',opts:['Synchronous code','Handle promises more cleanly','Create loops','Define classes'],ans:1,exp:'async/await is syntactic sugar over Promises for cleaner async code'},
        {q:'What does JSON.stringify() do?',opts:['Parses JSON string','Converts object to JSON string','Validates JSON','Compresses data'],ans:1,exp:'JSON.stringify() serializes a JS object to a JSON string'},
        {q:'Which event fires when DOM is fully loaded?',opts:['onload','DOMContentLoaded','onready','onstart'],ans:1,exp:'DOMContentLoaded fires when HTML is parsed; load waits for all resources'}
      ]
    },
    {
      title:'Programming - Java Core Concepts',
      year:'2024', duration:40, topic:'Java',
      questions:[
        {q:'What is the default value of an int in Java?',opts:['null','0','1','-1'],ans:1,exp:'Primitive int defaults to 0 in Java'},
        {q:'Which keyword prevents a class from being subclassed?',opts:['static','abstract','final','private'],ans:2,exp:'final class cannot be extended'},
        {q:'What is autoboxing in Java?',opts:['Converting int to Integer automatically','Manual type casting','Array conversion','String parsing'],ans:0,exp:'Autoboxing = automatic conversion between primitive and wrapper types'},
        {q:'What does the "this" keyword refer to?',opts:['Parent class','Current object instance','Static method','Interface'],ans:1,exp:'"this" refers to the current object instance'},
        {q:'Which collection does not allow duplicates?',opts:['ArrayList','LinkedList','HashSet','HashMap'],ans:2,exp:'HashSet stores unique elements only'},
        {q:'What is the difference between == and .equals() in Java?',opts:['No difference','== compares references, .equals() compares content','== compares content','Both compare references'],ans:1,exp:'== checks reference equality; .equals() checks logical/content equality'},
        {q:'What is a checked exception?',opts:['Runtime exception','Exception that must be handled or declared','Error','Unchecked exception'],ans:1,exp:'Checked exceptions must be caught or declared with throws'},
        {q:'What does the static keyword mean?',opts:['Belongs to instance','Belongs to class, not instance','Cannot be changed','Private access'],ans:1,exp:'static members belong to the class, shared across all instances'},
        {q:'What is method overloading?',opts:['Same method name, different parameters','Child overrides parent method','Abstract method','Static method'],ans:0,exp:'Overloading = same name, different parameter list (compile-time polymorphism)'},
        {q:'Which interface must be implemented for sorting with Collections.sort()?',opts:['Serializable','Comparable','Cloneable','Runnable'],ans:1,exp:'Comparable interface with compareTo() enables natural ordering'}
      ]
    },
    {
      title:'Programming - Data Structures & Algorithms',
      year:'2024', duration:45, topic:'DSA',
      questions:[
        {q:'What is the time complexity of accessing an element in an array by index?',opts:['O(n)','O(log n)','O(1)','O(n²)'],ans:2,exp:'Array index access is O(1) — direct memory address calculation'},
        {q:'Which data structure is best for implementing a browser back button?',opts:['Queue','Stack','Heap','Graph'],ans:1,exp:'Stack (LIFO) — last visited page is first to go back to'},
        {q:'What is the time complexity of inserting into a balanced BST?',opts:['O(1)','O(log n)','O(n)','O(n log n)'],ans:1,exp:'Balanced BST height is log n, so insert is O(log n)'},
        {q:'What algorithm is used in GPS shortest path finding?',opts:['BFS','DFS','Dijkstra','Bubble Sort'],ans:2,exp:"Dijkstra's algorithm finds shortest path in weighted graphs"},
        {q:'What is a circular linked list?',opts:['List with no nodes','Last node points to first node','Doubly linked list','Sorted list'],ans:1,exp:'Circular linked list: tail.next points back to head'},
        {q:'What is the best case time complexity of bubble sort?',opts:['O(n²)','O(n log n)','O(n)','O(1)'],ans:2,exp:'With early termination, bubble sort is O(n) when already sorted'},
        {q:'What is a priority queue?',opts:['FIFO queue','Queue where elements are served by priority','Stack','Deque'],ans:1,exp:'Priority queue serves highest (or lowest) priority element first'},
        {q:'What is dynamic programming?',opts:['Using dynamic memory','Breaking problem into overlapping subproblems and caching results','Recursive only','Greedy approach'],ans:1,exp:'DP = memoization/tabulation of overlapping subproblem solutions'},
        {q:'What is the space complexity of a recursive fibonacci without memoization?',opts:['O(1)','O(n)','O(log n)','O(2^n)'],ans:1,exp:'Call stack depth is O(n) for recursive fibonacci'},
        {q:'Which sorting algorithm is most efficient for nearly sorted data?',opts:['Quick Sort','Merge Sort','Insertion Sort','Heap Sort'],ans:2,exp:'Insertion sort is O(n) for nearly sorted data — best adaptive sort'}
      ]
    }
  ],
  mocks: [
    {
      title:'Programming Mock - Mixed Languages',
      company:'TCS', duration:30,
      questions:[
        {q:'What does print(2**8) output in Python?',opts:['16','64','256','512'],ans:2,exp:'** is exponentiation: 2^8 = 256'},
        {q:'Which Python method splits a string into a list?',opts:['split()','slice()','divide()','cut()'],ans:0,exp:'str.split() splits by delimiter and returns a list'},
        {q:'What is the output of [1,2,3][-1] in Python?',opts:['1','2','3','Error'],ans:2,exp:'Negative indexing: -1 is the last element = 3'},
        {q:'In JavaScript, what does "use strict" do?',opts:['Enables strict mode to catch common errors','Disables all errors','Makes code faster','Enables ES6'],ans:0,exp:'"use strict" enables strict mode, preventing silent errors'},
        {q:'What is NaN in JavaScript?',opts:['Null value','Not a Number — result of invalid math','Undefined variable','Empty string'],ans:1,exp:'NaN = Not a Number, result of operations like 0/0 or parseInt("abc")'},
        {q:'Which Java access modifier makes a member accessible only within the class?',opts:['public','protected','default','private'],ans:3,exp:'private restricts access to the declaring class only'},
        {q:'What is a constructor in Java?',opts:['A method that returns a value','A special method called when object is created','A static method','An interface method'],ans:1,exp:'Constructor initializes a new object; same name as class, no return type'},
        {q:'What does O(1) mean?',opts:['Linear time','Constant time','Logarithmic time','Quadratic time'],ans:1,exp:'O(1) = constant time — does not depend on input size'},
        {q:'What is recursion?',opts:['A loop','A function that calls itself','A data structure','A sorting algorithm'],ans:1,exp:'Recursion = function calls itself with a smaller subproblem until base case'},
        {q:'Which of these is NOT a primitive data type in Java?',opts:['int','boolean','String','char'],ans:2,exp:'String is a class (reference type) in Java, not a primitive'}
      ]
    },
    {
      title:'Programming Mock - Python & JS',
      company:'Infosys', duration:30,
      questions:[
        {q:'What is list comprehension in Python?',opts:['A loop','Concise way to create lists','A sorting method','A class'],ans:1,exp:'[x*2 for x in range(5)] creates [0,2,4,6,8] — concise list creation'},
        {q:'What does dict.get(key, default) do?',opts:['Deletes key','Returns value or default if key missing','Updates key','Checks if key exists'],ans:1,exp:'dict.get() safely returns default value if key not found'},
        {q:'What is a decorator in Python?',opts:['A class','A function that wraps another function','A loop','A module'],ans:1,exp:'Decorators modify function behavior using @syntax'},
        {q:'What is the difference between is and == in Python?',opts:['No difference','is checks identity, == checks equality','is checks type','== checks identity'],ans:1,exp:'"is" checks if two variables point to same object; "==" checks value equality'},
        {q:'What does Array.filter() return in JavaScript?',opts:['Modified original array','New array with elements passing the test','Single value','Boolean'],ans:1,exp:'filter() returns new array with elements where callback returns true'},
        {q:'What is event bubbling in JavaScript?',opts:['Event fires only on target','Event propagates up through parent elements','Event fires on all elements','Event is cancelled'],ans:1,exp:'Bubbling: event fires on target then propagates up to ancestors'},
        {q:'What is the purpose of Promise.all()?',opts:['Runs promises sequentially','Waits for all promises to resolve','Cancels all promises','Retries failed promises'],ans:1,exp:'Promise.all() resolves when ALL promises resolve, rejects if any fails'},
        {q:'What does the spread operator (...) do in JavaScript?',opts:['Creates a loop','Expands iterable into individual elements','Defines rest params','Imports modules'],ans:1,exp:'Spread expands arrays/objects: [...arr1, ...arr2] merges arrays'},
        {q:'What is memoization?',opts:['Memory management','Caching function results to avoid recomputation','A sorting technique','A design pattern'],ans:1,exp:'Memoization stores results of expensive function calls for reuse'},
        {q:'What is tail recursion?',opts:['Recursion with no base case','Recursive call is the last operation in the function','Recursion with loops','Mutual recursion'],ans:1,exp:'Tail recursion: recursive call is last action, enabling stack optimization'}
      ]
    },
    {
      title:'Programming Mock - Java & DSA',
      company:'Wipro', duration:30,
      questions:[
        {q:'What is the output of 5 % 2 in Java?',opts:['2','2.5','1','0'],ans:2,exp:'% is modulo: 5 divided by 2 leaves remainder 1'},
        {q:'Which Java collection maintains insertion order?',opts:['HashSet','HashMap','LinkedHashMap','TreeSet'],ans:2,exp:'LinkedHashMap maintains insertion order unlike HashMap'},
        {q:'What is an interface in Java?',opts:['A class with no methods','A contract defining method signatures','A final class','An abstract method'],ans:1,exp:'Interface defines a contract; implementing classes must provide method bodies'},
        {q:'What is the difference between ArrayList and LinkedList?',opts:['No difference','ArrayList uses array (fast access), LinkedList uses nodes (fast insert/delete)','LinkedList is faster for all operations','ArrayList is always better'],ans:1,exp:'ArrayList: O(1) access, O(n) insert. LinkedList: O(n) access, O(1) insert at head'},
        {q:'What does BFS use?',opts:['Stack','Queue','Heap','Array'],ans:1,exp:'BFS uses a Queue (FIFO) to explore level by level'},
        {q:'What is a graph?',opts:['A chart','A collection of nodes connected by edges','A sorted array','A tree with one root'],ans:1,exp:'Graph = vertices (nodes) + edges (connections), can be directed or undirected'},
        {q:'What is the time complexity of HashMap get()?',opts:['O(n)','O(log n)','O(1) average','O(n²)'],ans:2,exp:'HashMap get() is O(1) average case with good hash function'},
        {q:'What is a stack overflow error?',opts:['Memory full','Too many recursive calls exhaust the call stack','Array out of bounds','Null pointer'],ans:1,exp:'Stack overflow occurs when recursion depth exceeds the call stack limit'},
        {q:'What is the purpose of the Comparable interface?',opts:['Cloning objects','Defining natural ordering for sorting','Serialization','Thread safety'],ans:1,exp:'Comparable.compareTo() defines natural ordering used by Collections.sort()'},
        {q:'What is Big O notation?',opts:['Exact runtime','Upper bound on algorithm time/space complexity','Lower bound','Average case'],ans:1,exp:'Big O describes worst-case upper bound of algorithm complexity'}
      ]
    },
    {
      title:'Programming Mock - Full Stack Concepts',
      company:'Cognizant', duration:30,
      questions:[
        {q:'What is REST API?',opts:['A database','Architectural style for web services using HTTP','A programming language','A framework'],ans:1,exp:'REST = Representational State Transfer, uses HTTP methods (GET/POST/PUT/DELETE)'},
        {q:'What HTTP status code means "Not Found"?',opts:['200','201','404','500'],ans:2,exp:'404 = resource not found; 200 = OK; 500 = server error'},
        {q:'What is SQL injection?',opts:['A database query','A security attack inserting malicious SQL code','A join operation','A stored procedure'],ans:1,exp:'SQL injection exploits unsanitized input to manipulate database queries'},
        {q:'What does CSS stand for?',opts:['Computer Style Sheets','Cascading Style Sheets','Creative Style System','Coded Style Sheets'],ans:1,exp:'CSS = Cascading Style Sheets, used to style HTML elements'},
        {q:'What is the purpose of a primary key in a database?',opts:['Allows duplicates','Uniquely identifies each record','Links two tables','Speeds up queries'],ans:1,exp:'Primary key uniquely identifies each row in a table'},
        {q:'What is Git?',opts:['A programming language','A distributed version control system','A database','A web server'],ans:1,exp:'Git tracks code changes and enables collaboration via version control'},
        {q:'What does npm stand for?',opts:['Node Package Manager','New Programming Module','Network Protocol Manager','Node Process Monitor'],ans:0,exp:'npm = Node Package Manager, manages JavaScript dependencies'},
        {q:'What is a foreign key?',opts:['A primary key in another table','A key that references primary key of another table','An encrypted key','A unique key'],ans:1,exp:'Foreign key creates a link between two tables by referencing another table\'s primary key'},
        {q:'What is the difference between GET and POST?',opts:['No difference','GET retrieves data (visible in URL), POST sends data in body','GET is faster','POST is more secure always'],ans:1,exp:'GET: data in URL, idempotent. POST: data in body, used for creating/updating'},
        {q:'What is a CDN?',opts:['A database type','Content Delivery Network — distributes content geographically','A CSS framework','A JavaScript library'],ans:1,exp:'CDN delivers content from servers closest to the user for faster load times'}
      ]
    },
    {
      title:'Programming Mock - Problem Solving',
      company:'Accenture', duration:30,
      questions:[
        {q:'What is the output of: x=5; x+=3; print(x) in Python?',opts:['5','3','8','15'],ans:2,exp:'x+=3 is x=x+3, so 5+3=8'},
        {q:'How many times does this loop run: for i in range(2,10,2)?',opts:['4','5','8','10'],ans:0,exp:'range(2,10,2) = 2,4,6,8 — 4 iterations'},
        {q:'What is the output of: console.log(1 == "1") in JavaScript?',opts:['false','true','Error','undefined'],ans:1,exp:'== does type coercion: "1" is coerced to 1, so 1==1 is true'},
        {q:'What is the output of: console.log(1 === "1")?',opts:['false','true','Error','undefined'],ans:0,exp:'=== strict equality: number 1 !== string "1", so false'},
        {q:'What does this Python code return: [x**2 for x in range(4)]?',opts:['[1,4,9,16]','[0,1,4,9]','[0,2,4,6]','[1,2,3,4]'],ans:1,exp:'range(4)=0,1,2,3; squared = 0,1,4,9'},
        {q:'What is the time complexity of finding an element in a sorted array using binary search?',opts:['O(n)','O(1)','O(log n)','O(n log n)'],ans:2,exp:'Binary search halves the search space each step = O(log n)'},
        {q:'What does this return: "hello".upper() in Python?',opts:['hello','HELLO','Hello','hELLO'],ans:1,exp:'str.upper() converts all characters to uppercase'},
        {q:'What is the output of Math.floor(4.9) in JavaScript?',opts:['5','4','4.9','Error'],ans:1,exp:'Math.floor() rounds down to nearest integer: 4.9 → 4'},
        {q:'Which Python function returns the largest item in an iterable?',opts:['largest()','max()','top()','peak()'],ans:1,exp:'max() returns the largest value: max([3,1,4,1,5]) = 5'},
        {q:'What is the output of: print(len({1,2,2,3})) in Python?',opts:['4','3','2','Error'],ans:1,exp:'Sets remove duplicates: {1,2,2,3} = {1,2,3}, len=3'}
      ]
    }
  ]
};
