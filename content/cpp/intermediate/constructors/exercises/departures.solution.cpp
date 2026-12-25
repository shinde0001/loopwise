#include <iostream>
#include <sstream>
#include <string>

std::string two(int n) {
    return (n < 10 ? "0" : "") + std::to_string(n);
}

class Departure {
public:
    explicit Departure(int minutes) : minutes_(minutes) {}
    Departure(int hour, int minute) : minutes_(hour * 60 + minute) {}

    std::string text() {
        return two(minutes_ / 60) + ":" + two(minutes_ % 60);
    }

private:
    int minutes_ = 0;
};

int main() {
    std::string line;
    while (std::getline(std::cin, line)) {
        std::istringstream words(line);
        int first = 0;
        int second = 0;
        words >> first;
        if (words >> second) {
            std::cout << Departure(first, second).text() << "\n";
        } else {
            std::cout << Departure(first).text() << "\n";
        }
    }
    return 0;
}
