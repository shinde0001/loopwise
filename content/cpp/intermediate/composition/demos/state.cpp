#include <iostream>
#include <string>

enum class Service { running, stopped };

class Cabin {
public:
    explicit Cabin(int number) : number_(number) {}
    void stop() { service_ = Service::stopped; }
    void start() { service_ = Service::running; }
    std::string label() const {
        return "Cabin " + std::to_string(number_) + (service_ == Service::running ? ": running" : ": stopped");
    }

private:
    int number_ = 0;
    Service service_ = Service::running;
};

int main() {
    Cabin c(4);
    c.stop();
    std::cout << c.label() << "\n";
    c.start();
    std::cout << c.label() << "\n";
    return 0;
}
