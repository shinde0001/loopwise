#include <iostream>
#include <string>

struct Guest {
    std::string name;
    double weight = 0.0;
    bool hasTicket = false;
};

void show(const Guest& g) {
    std::cout << g.name << ": " << g.weight << " kg";
    if (!g.hasTicket) {
        std::cout << ", no ticket";
    }
    std::cout << "\n";
}

int main() {
    Guest first{"Mia", 61.5, true};
    Guest second;
    second.name = "Jon";
    second.weight = 80.0;
    show(first);
    show(second);
    return 0;
}
