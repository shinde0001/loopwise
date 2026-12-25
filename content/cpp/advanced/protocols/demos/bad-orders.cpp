#include <iostream>
#include <sstream>
#include <string>
#include <vector>

std::string answer(const std::string& line, int& free_seats) {
    std::istringstream words(line);
    std::string command;
    words >> command;
    if (command == "FREE") {
        return "FREE " + std::to_string(free_seats);
    }
    int seats = 0;
    if (command != "BOOK" || !(words >> seats) || seats < 1) {
        return "ERR bad order";
    }
    if (seats > free_seats) {
        return "ERR full";
    }
    free_seats -= seats;
    return "OK";
}

int main() {
    int free_seats = 10;
    std::vector<std::string> lines = {"BOOK", "BOOK -2", "BOOK two", "book 3", "", "BOOK 2"};
    for (const std::string& line : lines) {
        std::cout << "[" << line << "] -> " << answer(line, free_seats) << "\n";
    }
    return 0;
}
