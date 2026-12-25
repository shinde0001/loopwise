#include <functional>
#include <iostream>
#include <queue>
#include <vector>

int main() {
    std::priority_queue<int, std::vector<int>, std::greater<int>> best;
    int wind = 0;
    while (std::cin >> wind) {
        best.push(wind);
        if (best.size() > 3) {
            best.pop();
        }
    }
    std::vector<int> top;
    while (!best.empty()) {
        top.push_back(best.top());
        best.pop();
    }
    std::cout << "top:";
    for (auto it = top.rbegin(); it != top.rend(); ++it) {
        std::cout << " " << *it;
    }
    std::cout << "\n";
    return 0;
}
