#include <iostream>
#include <sstream>
#include <string>
#include <variant>

struct Booking {
    std::string name;
    int seats = 0;
    int trip = 0;
};

std::variant<Booking, std::string> parse_booking(const std::string& line) {
    std::istringstream in(line);
    Booking b;
    if (!(in >> b.name >> b.seats >> b.trip)) {
        return "a name and two numbers are needed";
    }
    if (b.seats < 1 || b.seats > 8) {
        return "a cabin has 1 to 8 seats";
    }
    if (b.trip < 1 || b.trip > 20) {
        return "there is no trip " + std::to_string(b.trip);
    }
    return b;
}

int main() {
    std::string line;
    while (std::getline(std::cin, line)) {
        auto result = parse_booking(line);
        if (std::holds_alternative<Booking>(result)) {
            const Booking& b = std::get<Booking>(result);
            std::cout << b.name << ": " << b.seats << " seats on trip " << b.trip << "\n";
        } else {
            std::cout << "Refused: " << std::get<std::string>(result) << "\n";
        }
    }
    return 0;
}
