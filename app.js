const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;
const bodyParser = require('body-parser');
const db = require('./DBConnection.js');

// CORS middleware
app.use(cors());

app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

app.post('/employee/get_by_companyid', (req, res) => {
  try {
    const companyId = req.body.companyid;
    if (!companyId) {
      return res.status(400).json({ error: 'Company ID is required' });
    }
    
    db.request(`SELECT * FROM Employee WHERE Employee_CompanyID = ${companyId}`,
      function(results) {
        if (results && results.recordset) {
          res.json(results.recordset[0] || {});
        } else {
          res.status(404).json({ error: 'No data found' });
        }
      });
  } catch (error) {
    console.error('Error in get_by_companyid:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.get('/employee/get_all', (req, res) => {
  try {
    db.request("SELECT * FROM Employee",
      function(results) {
        if (results && results.recordset) {
          res.json(results.recordset);
        } else {
          res.json([]);
        }
      });
  } catch (error) {
    console.error('Error in get_all employees:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.get('/company/get_all', (req, res) => {
  try {
    db.request("SELECT * FROM Company",
      function(results) {
        if (results && results.recordset) {
          res.json(results.recordset);
        } else {
          res.json([]);
        }
      });
  } catch (error) {
    console.error('Error in get_all companies:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});


app.post('/individual/sign_up', (req, res) => {
  try {
    const { ssn, firstname, lastname, mail, phone } = req.body;
    
    if (!ssn || !firstname || !lastname || !mail) {
      return res.status(400).json({ error: 'Required fields are missing' });
    }
    
    console.log('Individual signup:', firstname);
    
    const query = `INSERT INTO Individual (IndividualSSN, FirstName, LastName, IndividualMail, IndividualPhoneNumber) 
                   VALUES (${ssn}, '${firstname}', '${lastname}', '${mail}', '${phone || ''}')`;
    
    db.request(query, function(results) {
      res.json({ success: true, results });
    });
  } catch (error) {
    console.error('Error in individual sign_up:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.post('/company/sign_up', (req, res) => {
  try {
    const { taxno, sector, name, employees, projects } = req.body;
    
    if (!taxno || !sector || !name) {
      return res.status(400).json({ error: 'Required fields are missing' });
    }
    
    console.log('Company signup:', sector);

    const query = `EXEC CompanyInsert_SP 
                   @TaxNo=${taxno}, 
                   @Sector='${sector}', 
                   @CompanyName='${name}', 
                   @NumberOfEmployees='${employees || 0}', 
                   @NumberOfProjects='${projects || 0}'`;
    
    db.request(query, function(results) {
      res.json({ success: true, results });
    });
  } catch (error) {
    console.error('Error in company sign_up:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.post('/post_test', (req, res) => {
  try {
    res.json(req.body);
  } catch (error) {
    console.error('Error in post_test:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.listen(port, '0.0.0.0', () => {
  console.log(`Server running on port ${port}!`);
});