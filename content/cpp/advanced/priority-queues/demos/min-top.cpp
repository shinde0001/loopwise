#include <functional>
#include <iostream>
#include <queue>
#include <vector>

int main() {
    std::priority_queue<int, std::vector<int>, std::greater<int>> q;
    for (int x : {5, 1, 8, 3}) {
        q.push(x);
    }
    std::cout << "top " << q.top() << "\n";
    return 0;
}
