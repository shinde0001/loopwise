#include <iostream>
#include <sstream>
#include <string>

int price(int trip, int season = 0) {
    return 20 + trip * 5 + season;
}

int report_total() {
    return price(1) + price(2);
}

int main() {
    std::string text;
    while (std::getline(std::cin, text)) {
        std::istringstream words(text);
        int trip = 0;
        int season = 0;
        words >> trip;
        if (words >> season) {
            std::cout << "Trip " << trip << ": " << price(trip, season) << "\n";
        } else {
            std::cout << "Trip " << trip << ": " << price(trip) << "\n";
        }
    }
    std::cout << "Report: " << report_total() << "\n";
    return 0;
}
