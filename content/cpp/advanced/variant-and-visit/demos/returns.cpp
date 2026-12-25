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
    std::vector<Message> inbox = {Wind{45}, Wind{75}, Temperature{-25}, Fault{"door"}};
    int dangerous = 0;
    for (const Message& m : inbox) {
        if (std::visit(Danger{}, m)) {
            ++dangerous;
        }
    }
    std::cout << dangerous << " of " << inbox.size() << " are dangerous\n";
    return 0;
}
