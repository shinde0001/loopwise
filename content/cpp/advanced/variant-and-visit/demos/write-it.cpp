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
    Message m = Temperature{12};
    std::visit(Show{}, m);
    m = Wind{38};
    std::visit(Show{}, m);
    std::cout << "position in the list: " << m.index() << "\n";
    return 0;
}
