#include <iostream>
#include <string>

enum class Service { running, stopped };

class Cabin {
public:
    Cabin(int number, int seats) : number_(number), seats_(seats) {}

    bool board(int n) {
        if (service_ == Service::stopped || n < 1 || guests_ + n > seats_) {
            return false;
        }
        guests_ += n;
        return true;
    }
    void stop() { service_ = Service::stopped; }
    void start() { service_ = Service::running; }
    std::string label() const {
        return "Cabin " + std::to_string(number_) + ": " + std::to_string(guests_) + " guests, "
            + (service_ == Service::running ? "running" : "stopped");
    }

private:
    int number_ = 0;
    int seats_ = 0;
    int guests_ = 0;
    Service service_ = Service::running;
};

int main() {
    Cabin c(4, 8);
    std::string order;
    while (std::cin >> order) {
        if (order == "board") {
            int n = 0;
            std::cin >> n;
            std::cout << (c.board(n) ? "ok" : "refused") << "\n";
        } else if (order == "stop") {
            c.stop();
            std::cout << "stopped\n";
        } else if (order == "start") {
            c.start();
            std::cout << "running\n";
        }
    }
    std::cout << c.label() << "\n";
    return 0;
}
