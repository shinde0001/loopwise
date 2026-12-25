#include <iostream>
#include <string>

struct Message {
    int kind = 0;
    int kmh = 0;
    int celsius = 0;
    std::string text;
};

int main() {
    Message m;
    m.kind = 1;
    m.kmh = 45;
    std::cout << "temperature: " << m.celsius << " C\n";
    return 0;
}
