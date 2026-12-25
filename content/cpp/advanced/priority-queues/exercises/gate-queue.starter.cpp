#include <iostream>
#include <queue>
#include <string>
#include <vector>

int main() {
    std::string command;
    while (std::cin >> command) {
        if (command == "add") {
            std::string name;
            int priority = 0;
            std::cin >> name >> priority;
        } else if (command == "next") {
            std::cout << "nobody waiting\n";
        }
    }
    return 0;
}
