#include <future>
#include <iostream>
#include <stdexcept>
#include <vector>

int wind_of(int lift) {
    if (lift < 1 || lift > 9) {
        throw std::runtime_error("no sensor");
    }
    return lift * 7 % 30;
}

int main() {
    std::vector<int> lifts;
    int lift = 0;
    while (std::cin >> lift && lifts.size() < 10) {
        lifts.push_back(lift);
    }
    std::vector<std::future<int>> winds;
    for (int l : lifts) {
        winds.push_back(std::async(std::launch::async, wind_of, l));
    }
    int answered = 0;
    for (std::size_t i = 0; i < lifts.size(); i++) {
        try {
            int wind = winds[i].get();
            std::cout << "Lift " << lifts[i] << ": " << wind << " km/h\n";
            answered++;
        } catch (const std::runtime_error& e) {
            std::cout << "Lift " << lifts[i] << ": " << e.what() << "\n";
        }
    }
    std::cout << "Answered: " << answered << " of " << lifts.size() << "\n";
    return 0;
}
