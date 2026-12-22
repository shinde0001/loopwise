#include <iostream>
#include <string>

void show(std::string name, int guests, int cabin) {
    std::cout << name << ": " << guests << " guests in cabin " << cabin << "\n";
}

int main() {
    std::string name1 = "Mia";
    int guests1 = 4;
    int cabin1 = 12;
    show(name1, cabin1, guests1);
    return 0;
}
