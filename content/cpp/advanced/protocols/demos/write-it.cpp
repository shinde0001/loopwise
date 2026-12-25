#include <iostream>
#include <sstream>
#include <string>

std::string answer(const std::string& line) {
    std::istringstream words(line);
    std::string command;
    int lift = 0;
    words >> command;
    if (command == "HELLO") {
        return "HELLO 1";
    }
    if (command == "STATUS" && words >> lift && lift >= 1 && lift <= 3) {
        return "RUNNING " + std::to_string(lift);
    }
    return "ERR bad order";
}

int main() {
    std::istringstream input("HELLO\nSTATUS 2\nSTATUS 7\nstatus 1\n");
    std::string line;
    while (std::getline(input, line)) {
        std::cout << line << " -> " << answer(line) << "\n";
    }
    return 0;
}
