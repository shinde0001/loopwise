#include <iostream>
#include <string>
#include <variant>
#include <vector>

struct Wind {
    int kmh = 0;
};
struct Temperature {
    int celsius = 0;
};
struct Fault {
    std::string text;
};

using Message = std::variant<Wind, Temperature, Fault>;
int main() {
    std::vector<Message> inbox;
    std::string kind;
    while (std::cin >> kind) {
        if (kind == "fault") {
            std::string text;
            std::cin >> text;
            inbox.push_back(Fault{text});
        } else {
            int value = 0;
            std::cin >> value;
            if (kind == "wind") {
                inbox.push_back(Wind{value});
            } else {
                inbox.push_back(Temperature{value});
            }
        }
    }
    for (const Message& m : inbox) {
        if (std::holds_alternative<Wind>(m)) {
            std::cout << "wind " << std::get<Wind>(m).kmh << " km/h\n";
        } else if (std::holds_alternative<Temperature>(m)) {
            std::cout << "temperature " << std::get<Temperature>(m).celsius << " C\n";
        } else {
            std::cout << "FAULT: " << std::get<Fault>(m).text << "\n";
        }
    }
    return 0;
}
