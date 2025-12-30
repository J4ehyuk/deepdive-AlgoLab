const list = document.querySelector('.todo-list');
const createBtn = document.getElementById('create-btn');

let todos = []; // 할 일들 리스트

createBtn.addEventListener('click', createNewTodo);

function createNewTodo() {
    // 새로운 아이템 [객체] 생성하기
    const item = { // 초기 객체
        id: new Date().getTime(), // 고유한 값
        text: '',
        complete: false,
        priority: '중요도'
    }

    // 배열 처음에 새로운 아이템을 추가
    todos.unshift(item);

    // 요소 생성하기
    const { itemEl, inputEl, editBtnEl, removeBtnEl } = createTodoElement(item);

    // 리스트 요소 안에 방금 생성한 아이템 요소 추가
    list.prepend(itemEl);

    inputEl.removeAttribute('disabled');
    inputEl.focus();

    saveToLocalStorage();
}

function createTodoElement(item) { // 객체 참조 변수 item
    const itemEl = document.createElement('div');
    itemEl.classList.add('item');

        const checkboxEl = document.createElement('input');
        checkboxEl.type = 'checkbox';
        checkboxEl.checked = item.complete;

        if (item.complete) {
            itemEl.classList.add('complete');
        }

        const inputEl = document.createElement('input');
        inputEl.type = 'text';
        inputEl.value = item.text;
        inputEl.setAttribute('disabled', '');

    //=======================================================
    const priorityContainer = createPriorityElement(item);

    //=======================================================
    const actionEl = document.createElement('div');
    actionEl.classList.add('actions');

        const editBtnEl = document.createElement('button');
        editBtnEl.classList.add('material-icons');
        editBtnEl.innerText = 'edit';

        const removeBtnEl = document.createElement('button');
        removeBtnEl.classList.add('material-icons', 'remove-btn');
        removeBtnEl.innerText = 'remove_circles';

    //=======================================================
    checkboxEl.addEventListener('change', () => {
        item.complete = checkboxEl.checked; // 객체 값 바꾸기

        // 요소 값 바꾸기
        if (item.complete) {
            itemEl.classList.add('complete');
        }
        else {
            itemEl.classList.remove('complete');
        }
        saveToLocalStorage();
    })

    inputEl.addEventListener('blur', () => {
        // 입력 후 클릭으로 입력 칸을 벗어날 때
        inputEl.setAttribute('disabled', '');
        saveToLocalStorage();
    })

    inputEl.addEventListener('input', () => {
        item.text = inputEl.value; // 참조 변수이므로 객체의 값이 바뀜
    })

    editBtnEl.addEventListener('click', () => {
        // 수정 버튼 클릭 시, 재입력 가능.
        inputEl.removeAttribute('disabled');
        inputEl.focus();
    })

    removeBtnEl.addEventListener('click', () => {
        // 데이터 지우기: 삭제할 대상의 id와 다른 요소들만 todos 리스트로 만들어서 저장.
        todos = todos.filter(v => v.id !== item.id)
        itemEl.remove(); // 요소 지우기
        saveToLocalStorage();
    })

    actionEl.append(editBtnEl);
    actionEl.append(removeBtnEl);

    itemEl.append(checkboxEl);
    itemEl.append(inputEl);
    itemEl.append(priorityContainer);
    itemEl.append(actionEl);

    return { itemEl, inputEl, editBtnEl, removeBtnEl };
}

// 중요도 박스 반환하는 함수
function createPriorityElement(item){
    const priorityEl = document.createElement('div');
    priorityEl.classList.add('priority');
    priorityEl.innerText = item.priority;

    // 색상 클래스 추가
    priorityEl.classList.add(`priority${item.priority}`);

    // 드롭다운 메뉴 생성
    // ========================================================
    const dropdown = document.createElement('div');
    dropdown.classList.add('priority-dropdown');
    dropdown.style.display = 'none'; // 처음엔 숨김
    
    ['Low', 'Mid', 'High'].forEach(level => {
        const option = document.createElement('div');
        option.classList.add('priority-option');
        option.innerText = level;
        
        option.addEventListener('click', () => {
            item.priority = level;
            priorityEl.innerText = level;

            // 클래스 다시 설정
            priorityEl.className = 'priority';
            priorityEl.classList.add(`priority${level}`);

            dropdown.style.display = 'none';

            // 바뀐 중요도 다시 저장
            saveToLocalStorage();
        });

        dropdown.appendChild(option);
    })

    // 클릭 시 토글
    priorityEl.addEventListener('click', () => {
        dropdown.style.display = dropdown.style.display === 'none' ? 'block' : 'none';
    })

    const container = document.createElement('div');
    container.appendChild(priorityEl);
    container.appendChild(dropdown);

    return container;
}







function saveToLocalStorage() {
    const data = JSON.stringify(todos);

    window.localStorage.setItem('my_todos', data);
}


function loadFromLocalStorage() {
    const data = localStorage.getItem('my_todos');

    if (data) {
        todos = JSON.parse(data);
    }
}

function displayTodos() {
    loadFromLocalStorage();

    for (let i = 0; i < todos.length; i++) {
        const item = todos[i];
        const { itemEl } = createTodoElement(item);

        list.append(itemEl);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const sortList = document.getElementById('sort');
    sortList.addEventListener('change', todosFilter);
})

function todosFilter(event) {
    if (event.target.value === "nameAsc") {
        // 1. 먼저 정렬되지 않은 기존 리스트를 삭제하고
        remove_list_element(); 
        
        // 2. 기존 todos 복사해서 이름순으로 정렬한 리스트 생성
        sorted_by_name = [...todos]; // 복사
        sorted_by_name.sort((a, b) => a.text.localeCompare(b.text));

        // 3. list 태그에 추가하기
        for (let i = 0; i < todos.length; i++) {
            const item = sorted_by_name[i];
            const { itemEl } = createTodoElement(item);

            list.append(itemEl);
        }

    } else if (event.target.value === "nameDes") {
        remove_list_element(); 

        sorted_by_name = [...todos]; // 복사
        sorted_by_name.sort((a, b) => b.text.localeCompare(a.text));
        
         for (let i = 0; i < todos.length; i++) {
            const item = sorted_by_name[i];
            const { itemEl } = createTodoElement(item);
            list.append(itemEl);
        }
    }
    else if (event.target.value === "priority"){
        remove_list_element(); 
        
        sorted_by_priority = [...todos];

        const pri_val = new Map();
        pri_val.set('High', 0);
        pri_val.set('Mid', 1);
        pri_val.set('Low', 2);

        sorted_by_name.sort(
            (a, b) => pri_val.get(a.priority) - pri_val.get(b.priority)
        )

        for (let i = 0; i < todos.length; i++) {
            const item = sorted_by_name[i];
            const { itemEl } = createTodoElement(item);
            list.append(itemEl);
        }


    }
    else if (event.target.value === "default"){
        remove_list_element(); 
        
        displayTodos();
    }
}

function remove_list_element(){ 
    // 리스트의 요소들을 지우기
    while (list.firstChild){
        list.removeChild(list.firstChild);
    }
}

displayTodos();



