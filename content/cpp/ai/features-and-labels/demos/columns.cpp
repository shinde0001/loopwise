#include <iostream>
#include <string>
#include <vector>

struct Column {
    std::string name;
    bool known_at_eight;
};

int main() {
    const std::vector<Column> columns{
        {"guests booked", true},
        {"wind forecast", true},
        {"cabins used", false},
    };
    for (const Column& c : columns) {
        std::cout << c.name << ": " << (c.known_at_eight ? "use" : "leave out, known only in the evening") << "\n";
    }
    std::cout << "queue minutes: this is the label\n";
    return 0;
}
