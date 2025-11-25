document.addEventListener('DOMContentLoaded', () => {
    // --- DATA ---
    let posts = [
        { id: 1, title: '첫 번째 게시물', content: '부트스트랩과 자바스크립트로 만든 첫 게시물입니다.' },
        { id: 2, title: '두 번째 게시물', content: 'CRUD 기능을 구현해 봅시다.' },
        { id: 3, title: '세 번째 게시물', content: 'Heroic Features 템플릿은 멋진 디자인을 제공합니다.' },
        { id: 4, title: '네 번째 게시물', content: '이 카드는 동적으로 생성되었습니다.' },
    ];

    // --- STATE ---
    let isAdmin = false;

    // --- DOM Elements ---
    const postsContainer = document.getElementById('posts-container');
    const createPostBtn = document.getElementById('create-post-btn');
    const adminLink = document.getElementById('admin-link');
    const postModal = new bootstrap.Modal(document.getElementById('post-modal'));
    const postModalLabel = document.getElementById('post-modal-label');
    const savePostBtn = document.getElementById('save-post-btn');
    const postForm = document.getElementById('post-form');
    const postIdInput = document.getElementById('post-id');
    const postTitleInput = document.getElementById('post-title');
    const postContentInput = document.getElementById('post-content');

    // --- FUNCTIONS ---

    /**
     * Clears and resets the post form and modal title.
     */
    const resetPostForm = () => {
        postModalLabel.textContent = '새 게시물 작성';
        postIdInput.value = '';
        postForm.reset();
    };

    /**
     * Handles the form submission for both creating and editing a post.
     */
    const handlePostSave = () => {
        const title = postTitleInput.value.trim();
        const content = postContentInput.value.trim();
        const id = postIdInput.value;

        if (title && content) {
            if (id) {
                // Update existing post
                const postIndex = posts.findIndex(p => p.id == id);
                if (postIndex > -1) {
                    posts[postIndex].title = title;
                    posts[postIndex].content = content;
                }
            } else {
                // Create new post
                const newPost = {
                    id: Date.now(), // Simple unique ID
                    title: title,
                    content: content,
                };
                posts.push(newPost);
            }
            renderPosts();
            postModal.hide();
        } else {
            alert('제목과 내용을 모두 입력해주세요.');
        }
    };

    /**
     * URL에서 'admin' 쿼리 파라미터를 확인하여 관리자 모드를 설정합니다.
     */
    const checkAdminStatus = () => {
        const urlParams = new URLSearchParams(window.location.search);
        isAdmin = urlParams.get('admin') === 'true';

        if (isAdmin) {
            adminLink.textContent = 'Logout';
            adminLink.href = 'index.html'; // 로그아웃 시 메인 페이지로 이동
            createPostBtn.style.display = 'block'; // 관리자일 때만 새 글 작성 버튼 표시
        } else {
            createPostBtn.style.display = 'none'; // 일반 사용자는 새 글 작성 버튼 숨김
        }
    };

    /**
     * 게시물 데이터를 기반으로 HTML 카드를 생성하고 화면에 렌더링합니다.
     */
    const renderPosts = () => {
        postsContainer.innerHTML = ''; // 컨테이너 초기화
        posts.forEach(post => {
            const card = `
                <div class="col-lg-6 col-xxl-4 mb-5">
                    <div class="card bg-light border-0 h-100">
                        <div class="card-body text-center p-4 p-lg-5 pt-0 pt-lg-0">
                            <div class="feature bg-primary bg-gradient text-white rounded-3 mb-4 mt-n4">
                                <i class="bi bi-collection"></i> <!-- Bootstrap icon -->
                            </div>
                            <h2 class="fs-4 fw-bold">${post.title}</h2>
                            <p class="mb-0">${post.content}</p>
                        </div>
                        <div class="card-footer p-3 text-center ${isAdmin ? '' : 'd-none'}">
                             <button class="btn btn-sm btn-warning edit-btn" data-id="${post.id}">수정</button>
                             <button class="btn btn-sm btn-danger delete-btn" data-id="${post.id}">삭제</button>
                        </div>
                    </div>
                </div>
            `;
            postsContainer.innerHTML += card;
        });
    };

    // --- EVENT LISTENERS ---
    createPostBtn.addEventListener('click', () => {
        resetPostForm();
        postModal.show();
    });

    savePostBtn.addEventListener('click', handlePostSave);

    postsContainer.addEventListener('click', (e) => {
        if (e.target.classList.contains('edit-btn')) {
            const id = e.target.getAttribute('data-id');
            const post = posts.find(p => p.id == id);
            if (post) {
                postModalLabel.textContent = '게시물 수정';
                postIdInput.value = post.id;
                postTitleInput.value = post.title;
                postContentInput.value = post.content;
                postModal.show();
            }
        } else if (e.target.classList.contains('delete-btn')) {
            const id = e.target.getAttribute('data-id');
            if (confirm('정말로 이 게시물을 삭제하시겠습니까?')) {
                posts = posts.filter(p => p.id != id);
                renderPosts();
            }
        }
    });

    document.getElementById('post-modal').addEventListener('hidden.bs.modal', () => {
        resetPostForm();
    });

    // --- INITIALIZATION ---
    checkAdminStatus();
    renderPosts();
});
