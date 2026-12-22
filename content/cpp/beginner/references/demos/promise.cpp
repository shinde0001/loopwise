#include <iostream>
#include <string>

void announce(const std::string& text) {
    text = text + "!";
    std::cout << text << "\n";
}

int main() {
    announce("Please board");
    return 0;
}
