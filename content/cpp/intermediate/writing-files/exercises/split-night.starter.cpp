#include <fstream>
#include <iostream>
#include <string>

// Prints a file, so that you can see what is in it.
void show_file(const std::string& name) {
    std::ifstream in(name);
    if (!in) {
        std::cout << "Cannot open " << name << "\n";
        return;
    }
    std::cout << "--- " << name << "\n";
    std::string line;
    while (std::getline(in, line)) {
        std::cout << line << "\n";
    }
}

// Saves what is typed into night.txt, as the sensor would.
void save_input() {
    std::ofstream out("night.txt");
    std::string line;
    while (std::getline(std::cin, line)) {
        out << line << "\n";
    }
}

bool is_number(const std::string& text) {
    if (text.empty()) {
        return false;
    }
    for (char c : text) {
        if (c < '0' || c > '9') {
            return false;
        }
    }
    return true;
}

int main() {
    save_input();
    show_file("good.txt");
    show_file("bad.txt");
    return 0;
}
