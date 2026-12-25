#include <deque>
#include <iostream>
#include <string>

int main() {
    std::deque<int> line;
    std::string order;
    while (std::cin >> order) {
        if (order == "join" || order == "first") {
            int ticket = 0;
            std::cin >> ticket;
            if (order == "join") {
                line.push_back(ticket);
            } else {
                line.push_front(ticket);
            }
        } else if (order == "board") {
            if (line.empty()) {
                std::cout << "nobody waiting\n";
            } else {
                std::cout << "board " << line.front() << "\n";
                line.pop_front();
            }
        }
    }
    std::cout << "waiting: " << line.size() << "\n";
    return 0;
}
