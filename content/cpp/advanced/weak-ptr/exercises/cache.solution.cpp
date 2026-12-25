#include <iostream>
#include <map>
#include <memory>
#include <string>
#include <vector>

struct Forecast {
    std::string place_;
    explicit Forecast(std::string place) : place_(place) {
        std::cout << "loaded " << place_ << "\n";
    }
    ~Forecast() { std::cout << "dropped " << place_ << "\n"; }
};

std::map<std::string, std::weak_ptr<Forecast>> cache;
std::shared_ptr<Forecast> get_forecast(const std::string& place) {
    if (std::shared_ptr<Forecast> f = cache[place].lock()) {
        std::cout << "reused " << place << "\n";
        return f;
    }
    auto f = std::make_shared<Forecast>(place);
    cache[place] = f;
    return f;
}

int main() {
    std::vector<std::shared_ptr<Forecast>> screens;
    std::string order;
    while (std::cin >> order) {
        if (order == "open") {
            std::string place;
            std::cin >> place;
            screens.push_back(get_forecast(place));
        } else if (order == "close" && !screens.empty()) {
            screens.pop_back();
        }
    }
    std::cout << screens.size() << " screens open\n";
    return 0;
}
