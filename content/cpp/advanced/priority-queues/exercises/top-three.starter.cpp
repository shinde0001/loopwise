#include <functional>
#include <iostream>
#include <queue>
#include <vector>

int main() {
    std::priority_queue<int, std::vector<int>, std::greater<int>> best;
    int wind = 0;
    while (std::cin >> wind) {
        best.push(wind);
    }
    std::cout << "top:\n";
    return 0;
}
