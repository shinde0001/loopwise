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

struct Show {
    void operator()(const Wind& w) const { std::cout << "wind " << w.kmh << " km/h\n"; }
    void operator()(const Temperature& t) const { std::cout << "temperature " << t.celsius << " C\n"; }
    void operator()(const Fault& f) const { std::cout << "FAULT: " << f.text << "\n"; }
};

int main() {
    std::vector<Message> inbox = {Wind{45}, Temperature{-3}, Fault{"cable sensor"}, Wind{72}};
    for (const Message& m : inbox) {
        std::visit(Show{}, m);
    }
    int faults = 0;
    for (const Message& m : inbox) {
        if (std::holds_alternative<Fault>(m)) {
            ++faults;
        }
    }
    std::cout << faults << " fault(s)\n";
    return 0;
}
