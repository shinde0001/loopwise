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
        std::visit(Show{}, m);
    }
    return 0;
}
