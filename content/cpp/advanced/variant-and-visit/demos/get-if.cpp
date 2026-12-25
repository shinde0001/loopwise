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

void report(const Message& m) {
    if (const Wind* w = std::get_if<Wind>(&m)) {
        std::cout << "wind " << w->kmh << " km/h\n";
    } else {
        std::cout << "not a wind message\n";
    }
}

int main() {
    report(Wind{30});
    report(Temperature{4});
    return 0;
}
