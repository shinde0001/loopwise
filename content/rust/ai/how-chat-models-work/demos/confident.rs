fn main() {
    let next = ["eight", "nine", "ten"];
    let seen = [1, 18, 1];
    let all: i32 = seen.iter().sum();

    let mut best = 0;
    for i in 0..3 {
        println!("\"The first boat leaves at {}\": {:.2}", next[i], seen[i] as f32 / all as f32);
        if seen[i] > seen[best] {
            best = i;
        }
    }
    println!("The model says: {}", next[best]);
    println!("The timetable says: ten");
}
