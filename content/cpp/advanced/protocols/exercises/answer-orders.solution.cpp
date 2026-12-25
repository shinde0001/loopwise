#include <iostream>
#include <sstream>
#include <string>

// The answer of the server to one order. There are 10 seats at the start.
std::string answer(const std::string& line, int& free_seats) {
    std::istringstream words(line);
    std::string command;
    words >> command;
    std::string extra;
    if (command == "FREE" && !(words >> extra)) {
        return "FREE " + std::to_string(free_seats);
    }
    if (command == "QUIT" && !(words >> extra)) {
        return "BYE";
    }
    int seats = 0;
    if (command != "BOOK" || !(words >> seats) || seats < 1 || words >> extra) {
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
    std::string line;
    while (std::getline(std::cin, line)) {
        std::cout << answer(line, free_seats) << "\n";
    }
    return 0;
}
