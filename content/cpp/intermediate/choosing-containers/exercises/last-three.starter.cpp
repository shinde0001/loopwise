#include <deque>
#include <iostream>

int main() {
    std::deque<int> last;
    int wind = 0;
    while (std::cin >> wind) {
        last.push_back(wind);
        std::cout << wind << "\n";
    }
    return 0;
}
