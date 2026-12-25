#include <iostream>
#include <random>
#include <sstream>
#include <string>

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
    std::mt19937 random(5);
    const std::string letters = "BOKFRE 0123456789-x\n";
    int free_seats = 1000000;
    int strange = 0;
    for (int round = 0; round < 2000; round++) {
        std::string line = random() % 2 == 0 ? "BOOK " : "";
        int length = static_cast<int>(random() % 12);
        for (int i = 0; i < length; i++) {
            line += letters[random() % letters.size()];
        }
        std::string reply = answer(line, free_seats);
        bool known = reply == "OK" || reply == "ERR full" || reply == "ERR bad order" || reply.rfind("FREE ", 0) == 0;
        if (!known || free_seats < 0) {
            strange++;
        }
    }
    std::cout << "2000 random orders, strange answers: " << strange << "\n";
    std::cout << "free seats never below 0: " << (free_seats >= 0 ? "yes" : "no") << "\n";
    return 0;
}
