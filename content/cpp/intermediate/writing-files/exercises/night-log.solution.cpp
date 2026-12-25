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

void start_log() {
    std::ofstream out("log.txt");
    out << "Log started\n";
}

void log_line(int number, const std::string& text) {
    std::ofstream out("log.txt", std::ios::app);
    out << number << ": " << text << "\n";
}

int main() {
    start_log();
    std::string text;
    int number = 0;
    while (std::getline(std::cin, text)) {
        number++;
        log_line(number, text);
    }
    show_file("log.txt");
    return 0;
}
