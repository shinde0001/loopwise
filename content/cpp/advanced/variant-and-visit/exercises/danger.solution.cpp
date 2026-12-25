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
struct Danger {
    bool operator()(const Wind& w) const { return w.kmh > 60; }
    bool operator()(const Temperature& t) const { return t.celsius < -20; }
    bool operator()(const Fault&) const { return true; }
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
    int dangerous = 0;
    for (const Message& m : inbox) {
        if (std::visit(Danger{}, m)) {
            ++dangerous;
        }
    }
    std::cout << dangerous << " of " << inbox.size() << " are dangerous\n";
    return 0;
}
