#include <iostream>
#include <sstream>
#include <string>

// The answer of the server to one order. There are 10 seats at the start.
std::string answer(const std::string& line, int& free_seats) {
    std::istringstream words(line);
    std::string command;
    words >> command;
    if (command == "FREE") {
        return "FREE " + std::to_string(free_seats);
    }
    return "ERR bad order";
}

int main() {
    int free_seats = 10;
    std::string line;
    while (std::getline(std::cin, line)) {
        std::cout << answer(line, free_seats) << "\n";
    }
    return 0;
}
