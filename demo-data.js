window.DEMO_DATA = {
  A: {
    request: "Engineer, Texas",
    questions: [
      "Which kind of engineer: software, civil, mechanical, or another field?",
      "Texas: the whole state, or one city?"
    ],
    answers: ["Data engineer (software side)", "The whole state"],
    fetchPostings: 96, retries: 0, batches: 2,
    brief: {
      summary: "Data engineering is in steady demand across Texas, with 88 relevant postings from a wide mix of employers and a median posted salary near $112,500. Python, SQL and AWS lead the skill requests. Many employers want the same cloud-fluent profile, so pay and ad quality matter.",
      insights: [
        {topic:"demand",    text:"88 of 96 postings are for data engineers. The median posting is 9 days old, and 31 were posted in the last week.", confidence:"High",   postings:88},
        {topic:"pay",       text:"The middle half of posted pay is $98,000 to $131,000, with a median of $112,500. Only 27% of postings show pay.",   confidence:"Medium", postings:24},
        {topic:"skills",    text:"Python (71) and SQL (69) appear in most postings. AWS (44), Spark (38) and Airflow (31) follow.",                    confidence:"High",   postings:88},
        {topic:"employers", text:"Hiring is spread out: the five biggest employers account for 27 of the 88 postings.",                                 confidence:"High",   postings:88}
      ],
      recommendations: {
        job_title: "Data Engineer",
        salary_band: "98,000-131,000 USD per year (median 112,500)",
        top_skills: ["Python","SQL","AWS","Spark","Airflow","Snowflake","Docker","Kafka"]
      },
      hiring_outlook: "Competitive",
      outlook_reason: "Many employers want the same cloud and Python profile, and only about a quarter of ads show pay.",
      run_notes: {
        questions_and_answers: [
          "Which kind of engineer: software, civil, mechanical, or another field? -> Data engineer (software side)",
          "Texas: the whole state, or one city? -> The whole state"
        ],
        postings_fetched: 96, postings_analysed: 96,
        assumptions: [
          "Pay: posted ranges only (Adzuna estimates excluded); mid of min and max; hourly turned to yearly.",
          "Pay is in USD; no conversion."
        ]
      },
      stats: {
        relevant: 88, analysed: 96, median_age_days: 9, posted_last_7_days: 31,
        top_employers: [["Northwind Analytics",8],["Lone Star Health",6],["Bluebonnet Bank",5],["Cedar Logistics",4],["Mesa Energy",4]],
        pay_n: 24, pay_share: 0.27, pay_median: 112500, pay_p25: 98000, pay_p75: 131000, currency: "USD",
        top_skills: [["Python",71],["SQL",69],["AWS",44],["Spark",38],["Airflow",31],["Snowflake",27],["Docker",22],["Kafka",19]]
      }
    }
  },
  B: {
    request: "Data Analyst, Bangalore",
    questions: [
      "Data Analyst: only data analyst roles, or also business analyst and similar roles?",
      "Bangalore: the whole city, or a specific area or metro zone you prefer?"
    ],
    answers: ["Data analyst roles only", "The whole city, any area"],
    fetchPostings: 61, retries: 1, batches: 2,
    brief: {
      summary: "Bangalore has 54 relevant data analyst postings, most asking for the same core tools: SQL, Excel and Power BI. Posted pay is modest and only 31% of ads show it. Talent is plentiful relative to demand.",
      insights: [
        {topic:"demand",    text:"54 of 61 postings are for data analysts. The median posting is 12 days old, and 19 were posted in the last week.", confidence:"High",   postings:54},
        {topic:"pay",       text:"The middle half of posted pay is 600,000 to 1,050,000 INR a year, with a median of 780,000.",                        confidence:"Medium", postings:17},
        {topic:"skills",    text:"SQL (49), Excel (38) and Power BI (33) lead. Python (29) and Tableau (21) follow.",                                   confidence:"High",   postings:54},
        {topic:"employers", text:"No employer dominates: the top five hold 22 of the 54 postings.",                                                     confidence:"High",   postings:54}
      ],
      recommendations: {
        job_title: "Data Analyst",
        salary_band: "600,000-1,050,000 INR per year (median 780,000)",
        top_skills: ["SQL","Excel","Power BI","Python","Tableau","Statistics","Looker","R"]
      },
      hiring_outlook: "Favourable",
      outlook_reason: "Analyst skills are common and most ads ask for the same core tools, so a standard offer competes well.",
      run_notes: {
        questions_and_answers: [
          "Data Analyst: only data analyst roles, or also business analyst and similar roles? -> Data analyst roles only",
          "Bangalore: the whole city, or a specific area or metro zone you prefer? -> The whole city, any area"
        ],
        postings_fetched: 61, postings_analysed: 61,
        assumptions: [
          "Only 14 postings found at first; broadened the search (retry 1): longer date window and more title synonyms.",
          "Pay: posted ranges only (Adzuna estimates excluded); mid of min and max; hourly turned to yearly.",
          "Pay is in INR; no conversion."
        ]
      },
      stats: {
        relevant: 54, analysed: 61, median_age_days: 12, posted_last_7_days: 19,
        top_employers: [["Kaveri Retail Tech",6],["Nandi Fintech",5],["Deccan Insights",4],["Lalbagh Health",4],["Silk Board Logistics",3]],
        pay_n: 17, pay_share: 0.31, pay_median: 780000, pay_p25: 600000, pay_p75: 1050000, currency: "INR",
        top_skills: [["SQL",49],["Excel",38],["Power BI",33],["Python",29],["Tableau",21],["Statistics",17],["Looker",9],["R",8]]
      }
    }
  }
};
