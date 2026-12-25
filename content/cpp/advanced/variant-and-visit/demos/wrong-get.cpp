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
    std::cout << "temperature " << std::get<Temperature>(m).celsius << " C\n";
    return 0;
}
