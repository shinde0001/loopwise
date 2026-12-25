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
    Message m = Wind{45};
    std::cout << "holds wind: " << std::holds_alternative<Wind>(m) << "\n";
    std::cout << "wind " << std::get<Wind>(m).kmh << " km/h\n";
    m = Fault{"cable sensor"};
    std::cout << "holds wind: " << std::holds_alternative<Wind>(m) << "\n";
    std::cout << "fault: " << std::get<Fault>(m).text << "\n";
    return 0;
}
