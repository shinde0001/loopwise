#include <iostream>
#include <queue>

int main() {
    std::priority_queue<int> q;
    for (int x : {5, 1, 8, 3}) {
        q.push(x);
    }
    std::cout << "top " << q.top() << ", size " << q.size() << "\n";
    q.pop();
    std::cout << "top " << q.top() << ", size " << q.size() << "\n";
    return 0;
}
