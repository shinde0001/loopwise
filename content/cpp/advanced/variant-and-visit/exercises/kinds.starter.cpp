#include <iostream>
#include <string>
#include <vector>

struct Message {
    int kind = 0;
    int kmh = 0;
    int celsius = 0;
    std::string text;
};

int main() {
    std::vector<Message> inbox;
    std::string kind;
    while (std::cin >> kind) {
        Message m;
        if (kind == "fault") {
            m.kind = 3;
            std::cin >> m.text;
        } else if (kind == "wind") {
            m.kind = 1;
            std::cin >> m.kmh;
        } else {
            m.kind = 2;
            std::cin >> m.celsius;
        }
        inbox.push_back(m);
    }
    for (const Message& m : inbox) {
        if (m.kind == 1) {
            std::cout << "wind " << m.kmh << " km/h\n";
        } else if (m.kind == 2) {
            std::cout << "temperature " << m.celsius << " C\n";
        } else {
            std::cout << "FAULT: " << m.text << "\n";
        }
    }
    return 0;
}
