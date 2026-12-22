#include <iostream>
#include <string>

void show(bool open) {
    std::cout << "Open: " << open << "\n";
}

void show(const std::string& text) {
    std::cout << "Text: " << text << "\n";
}

int main() {
    std::string name = "Edda";
    show(name);
    show("Edda");
    return 0;
}
