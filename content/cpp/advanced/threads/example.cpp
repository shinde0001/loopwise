#include <iostream>
#include <thread>
#include <vector>

long count_people(int lift) {
    long people = 0;
    for (int minute = 1; minute <= 600; minute++) {
        people += minute % 10 + lift;
    }
    return people;
}

int main() {
    std::vector<long> results(3, 0);
    std::vector<std::thread> workers;
    for (int lift = 0; lift < 3; lift++) {
        workers.push_back(std::thread([lift, &results] {
            results[lift] = count_people(lift);
        }));
    }
    for (std::thread& t : workers) {
        t.join();
    }
    for (int lift = 0; lift < 3; lift++) {
        std::cout << "Lift " << lift << ": " << results[lift] << " people\n";
    }
    return 0;
}
