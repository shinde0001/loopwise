#include <iostream>
#include <optional>
#include <sstream>
#include <string>

struct Guests {
    std::string cabin;
    int count = 0;
};

std::optional<Guests> parse_guests(const std::string& line) {
    std::istringstream words(line);
    Guests g;
    std::string extra;
    if (!(words >> g.cabin >> g.count) || words >> extra) {
        return std::nullopt;
    }
    if (g.count < 0 || g.count > 8) {
        return std::nullopt;
    }
    return g;
}

int main() {
    for (std::string line : {"cabin1 6", "cabin2 -5", "cabin3", "cabin4 8"}) {
        std::optional<Guests> g = parse_guests(line);
        if (g) {
            std::cout << g->cabin << ": " << g->count << " guests\n";
        } else {
            std::cout << "Skipped: " << line << "\n";
        }
    }
    return 0;
}
