const PORTS: [&str; 5] = ["North Pier", "Ash Bay", "Old Mill", "Stonehaven", "Reed Point"];
const PERIODS: [&str; 3] = ["morning", "afternoon", "evening"];

struct Sailing {
    port: usize,
    period: usize,
    full: bool,
}

fn collect() -> Vec<Sailing> {
    let mut sailings = Vec::new();
    let mut state: u64 = 3;
    for i in 0..60 {
        let port = i % 5;
        let period = (i / 5) % 3;
        state = (state * 1103515245 + 12345) % 2147483648;
        let full = (state >> 16) % 10 < 2 + 2 * period as u64;
        let old_machine = port >= 3;
        if old_machine && period == 2 {
            continue;
        }
        sailings.push(Sailing { port, period, full });
    }
    sailings
}

fn main() {
    let sailings = collect();
    let mut seen = [[0; 3]; 5];
    let mut full = [[0; 3]; 5];
    for sailing in &sailings {
        seen[sailing.port][sailing.period] += 1;
        if sailing.full {
            full[sailing.port][sailing.period] += 1;
        }
    }

    println!("sailings collected: {}", sailings.len());
    for port in 0..PORTS.len() {
        for period in 0..PERIODS.len() {
            print!("{} {}: {} sailings, {} full", PORTS[port], PERIODS[period], seen[port][period], full[port][period]);
            if seen[port][period] == 0 {
                print!("  <- nobody yet");
            }
            println!();
        }
    }
}
