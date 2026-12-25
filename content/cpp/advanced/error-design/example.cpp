#include <iostream>
#include <sstream>
#include <string>
#include <variant>

struct Booking {
    std::string name;
    int seats = 0;
};

std::variant<Booking, std::string> parse_booking(const std::string& line) {
    std::istringstream in(line);
    Booking b;
    if (!(in >> b.name >> b.seats)) {
        return "the line needs a name and a number";
    }
    if (b.seats < 1 || b.seats > 8) {
        return "a cabin has 1 to 8 seats";
    }
    return b;
}

int main() {
    for (std::string line : {"Ana 3", "Ben", "Chen 12"}) {
        auto result = parse_booking(line);
        if (std::holds_alternative<Booking>(result)) {
            const Booking& b = std::get<Booking>(result);
            std::cout << b.name << ": " << b.seats << " seats\n";
        } else {
            std::cout << "Refused: " << std::get<std::string>(result) << "\n";
        }
    }
    return 0;
}
