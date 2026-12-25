#include <iostream>
#include <optional>
#include <stdexcept>
#include <string>
#include <vector>

std::vector<std::string> store;

void write_to_store(const std::string& name) {
    if (store.size() >= 3) {
        throw std::runtime_error("the store is full");
    }
    store.push_back(name);
}

std::optional<std::string> read_name(const std::string& line) {
    if (line.empty() || line.find(' ') != std::string::npos) {
        return std::nullopt;
    }
    return line;
}

int main() {
    std::string line;
    while (std::getline(std::cin, line)) {
        std::optional<std::string> name = read_name(line);
        if (!name) {
            std::cout << "Not a name: \"" << line << "\"\n";
            continue;
        }
        try {
            write_to_store(*name);
            std::cout << "Stored: " << *name << "\n";
        } catch (const std::runtime_error& e) {
            std::cout << "Error: " << e.what() << "\n";
        }
    }
    std::cout << "In the store: " << store.size() << "\n";
    return 0;
}
