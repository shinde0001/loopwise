#include <iostream>
#include <stdexcept>
#include <string>
#include <vector>

// Reads the number of guests from a text, as the server does.
int read_guests(const std::string& text) {
    return std::stoi(text);
}

int main() {
    std::vector<std::string> inputs = {"4", "0", "-3", "007", "4x", "", "99999999999"};
    for (const std::string& text : inputs) {
        try {
            int guests = read_guests(text);
            std::cout << "[" << text << "] -> " << guests << "\n";
        } catch (const std::invalid_argument&) {
            std::cout << "[" << text << "] -> not a number\n";
        } catch (const std::out_of_range&) {
            std::cout << "[" << text << "] -> too large for an int\n";
        }
    }
    return 0;
}
