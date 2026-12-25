#include <iostream>
#include <string>
#include <vector>

int main() {
    std::vector<int> line;
    std::string order;
    while (std::cin >> order) {
        if (order == "join") {
            int ticket = 0;
            std::cin >> ticket;
            line.push_back(ticket);
        }
    }
    std::cout << "waiting: " << line.size() << "\n";
    return 0;
}
